package com.momhelp.service.impl;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.momhelp.dto.VegetableRequestDTO;
import com.momhelp.dto.VegetableResponseDTO;
import com.momhelp.entity.Vegetable;
import com.momhelp.repository.VegetableRepository;
import com.momhelp.service.VegetableService;

@Service
@Transactional
public class VegetableServiceImpl implements VegetableService {

	@Autowired
	private VegetableRepository vegetableRepository;

	@Override
	public VegetableResponseDTO addVegetable(VegetableRequestDTO vegetableRequestDTO) {
		// Check for duplicate entry
		if (vegetableRepository.existsByNameAndAddedDate(vegetableRequestDTO.getName(),
				vegetableRequestDTO.getAddedDate())) {
			throw new RuntimeException("Vegetable with same name and date already exists!");
		}

		Vegetable vegetable = new Vegetable();
		vegetable.setName(vegetableRequestDTO.getName());
		vegetable.setWeight(vegetableRequestDTO.getWeight());
		vegetable.setUnit(vegetableRequestDTO.getUnit());
		vegetable.setAddedDate(vegetableRequestDTO.getAddedDate());
		vegetable.setUseBeforeDate(vegetableRequestDTO.getUseBeforeDate());

		// Auto-mark as spoiled if already expired
		if (vegetable.getUseBeforeDate().before(new Date())) {
			vegetable.setSpoiled(true);
		}

		Vegetable savedVegetable = vegetableRepository.save(vegetable);
		return convertToDTO(savedVegetable);
	}

	@Override
	public VegetableResponseDTO updateVegetable(Long id, VegetableRequestDTO vegetableRequestDTO) {
		Vegetable vegetable = vegetableRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Vegetable not found with id: " + id));

		vegetable.setName(vegetableRequestDTO.getName());
		vegetable.setWeight(vegetableRequestDTO.getWeight());
		vegetable.setUnit(vegetableRequestDTO.getUnit());
		vegetable.setAddedDate(vegetableRequestDTO.getAddedDate());
		vegetable.setUseBeforeDate(vegetableRequestDTO.getUseBeforeDate());

		// Auto-update spoiled status based on expiry date
		if (vegetable.getUseBeforeDate().before(new Date())) {
			vegetable.setSpoiled(true);
		} else {
			vegetable.setSpoiled(false);
		}

		Vegetable updatedVegetable = vegetableRepository.save(vegetable);
		return convertToDTO(updatedVegetable);
	}

	@Override
	public void deleteVegetable(Long id) {
		if (!vegetableRepository.existsById(id)) {
			throw new RuntimeException("Vegetable not found with id: " + id);
		}
		vegetableRepository.deleteById(id);
	}

	@Override
	public VegetableResponseDTO getVegetableById(Long id) {
		Vegetable vegetable = vegetableRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Vegetable not found with id: " + id));
		return convertToDTO(vegetable);
	}

	@Override
	public List<VegetableResponseDTO> getAllVegetables() {
		List<Vegetable> vegetables = vegetableRepository.findAll();
		return vegetables.stream().map(this::convertToDTO).collect(Collectors.toList());
	}

	@Override
	public List<VegetableResponseDTO> searchVegetablesByName(String name) {
		List<Vegetable> vegetables = vegetableRepository.findByNameContainingIgnoreCase(name);
		return vegetables.stream().map(this::convertToDTO).collect(Collectors.toList());
	}

	@Override
	public List<VegetableResponseDTO> getAvailableVegetables() {
		// This now returns vegetables sorted by use_before_date ASC (expiring soon
		// first)
		List<Vegetable> vegetables = vegetableRepository.findAvailableVegetables();
		return vegetables.stream().map(this::convertToDTO).collect(Collectors.toList());
	}

	@Override
	public List<VegetableResponseDTO> getSpoiledVegetables() {
		// This now automatically includes expired vegetables
		List<Vegetable> vegetables = vegetableRepository.findSpoiledVegetables();
		return vegetables.stream().map(this::convertToDTO).collect(Collectors.toList());
	}

	@Override
	public VegetableResponseDTO markAsSpoiled(Long id) {
		Vegetable vegetable = vegetableRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Vegetable not found with id: " + id));

		vegetable.setSpoiled(true);
		Vegetable updatedVegetable = vegetableRepository.save(vegetable);
		return convertToDTO(updatedVegetable);
	}

	@Override
	public void removeSpoiledVegetable(Long id) {
		Vegetable vegetable = vegetableRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Vegetable not found with id: " + id));

		if (!vegetable.isSpoiled() && !vegetable.getUseBeforeDate().before(new Date())) {
			throw new RuntimeException("Vegetable is not spoiled!");
		}

		vegetableRepository.deleteById(id);
	}

	// Helper method to convert Entity to DTO
	private VegetableResponseDTO convertToDTO(Vegetable vegetable) {
		return new VegetableResponseDTO(vegetable.getId(), vegetable.getName(), vegetable.getWeight(),
				vegetable.getUnit(), vegetable.getAddedDate(), vegetable.getUseBeforeDate(), vegetable.isSpoiled());
	}

	@Override
	public VegetableResponseDTO useVegetable(Long id, Double weightUsed) {
		Vegetable vegetable = vegetableRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Vegetable not found with id: " + id));

		// Check if vegetable is spoiled
		if (vegetable.isSpoiled() || vegetable.getUseBeforeDate().before(new Date())) {
			throw new RuntimeException("Cannot use spoiled vegetable!");
		}

		// Check if enough weight available
		if (vegetable.getWeight() < weightUsed) {
			throw new RuntimeException(
					"Not enough quantity! Available: " + vegetable.getWeight() + " " + vegetable.getUnit());
		}

		// Reduce weight
		double newWeight = vegetable.getWeight() - weightUsed;

		if (newWeight <= 0) {
			// Delete if nothing left
			vegetableRepository.deleteById(id);
			return null;
		} else {
			// Update weight
			vegetable.setWeight(newWeight);
			Vegetable updatedVegetable = vegetableRepository.save(vegetable);
			return convertToDTO(updatedVegetable);
		}
	}
}