package com.todoapp.service;

import com.todoapp.model.Task;
import com.todoapp.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service class for Task-related business logic.
 * It acts as a bridge between the Controller and the Repository.
 */
@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    // Get all tasks from the database
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    // Save a new task or update an existing one
    public Task saveTask(Task task) {
        return taskRepository.save(task);
    }

    // Update the task (toggle completed status or change title)
    public Task updateTask(Long id, Task taskDetails) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        
        task.setTitle(taskDetails.getTitle());
        task.setCompleted(taskDetails.isCompleted());
        
        return taskRepository.save(task);
    }

    // Delete a task by its ID
    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }
}
