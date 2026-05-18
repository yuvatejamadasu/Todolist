package com.todoapp.repository;

import com.todoapp.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for Task entity.
 * Extending JpaRepository provides CRUD operations automatically.
 */
@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    // No extra code needed! JpaRepository handles basic CRUD:
    // save(), findAll(), findById(), deleteById(), etc.
}
