package com.momhelp.repository;

import com.momhelp.entity.Vegetable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

@Repository
public interface VegetableRepository extends JpaRepository<Vegetable, Long> {

	// Find vegetables by name (for search functionality)
	List<Vegetable> findByNameContainingIgnoreCase(String name);

	// Find vegetables that are FRESH (not expired and not spoiled)
	// SORTED by use_before_date ASC (expiring soon first)
	@Query("SELECT v FROM Vegetable v WHERE v.useBeforeDate >= CURRENT_DATE AND v.isSpoiled = false ORDER BY v.useBeforeDate ASC")
	List<Vegetable> findAvailableVegetables();

	// Find SPOILED vegetables (expired OR manually marked as spoiled)
	@Query("SELECT v FROM Vegetable v WHERE v.useBeforeDate < CURRENT_DATE OR v.isSpoiled = true ORDER BY v.useBeforeDate DESC")
	List<Vegetable> findSpoiledVegetables();

	// Check if vegetable exists by name and date (for duplicate prevention)
	boolean existsByNameAndAddedDate(String name, Date addedDate);
}