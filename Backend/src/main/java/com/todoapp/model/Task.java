package com.todoapp.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Entity class representing a Task in the To-Do List.
 * This class maps to the 'tasks' table in the MySQL database.
 */
@Entity
@Table(name = "tasks")
@Data // Lombok annotation to generate Getters, Setters, toString, equals, and hashCode
@NoArgsConstructor // Generates a no-argument constructor
@AllArgsConstructor // Generates a constructor with all fields
public class Task {

    @Id // Specifies the primary key of the entity
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-increment ID
    private Long id;

    @Column(nullable = false) // Ensures the title cannot be null
    private String title;

    @Column(nullable = false) // Ensures completed field is always present
    private boolean completed = false;
}
