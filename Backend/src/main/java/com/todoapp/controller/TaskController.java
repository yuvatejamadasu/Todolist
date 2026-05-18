package com.todoapp.controller;

import com.todoapp.model.Task;
import com.todoapp.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for Task management.
 * Base URL: /tasks
 */
@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "*") // Allow frontend to connect from anywhere (e.g., Vercel)
public class TaskController {

    @Autowired
    private TaskService taskService;

    // 1. Get all tasks
    @GetMapping
    public List<Task> getAllTasks() {
        return taskService.getAllTasks();
    }

    // 2. Add a new task
    @PostMapping
    public Task addTask(@RequestBody Task task) {
        return taskService.saveTask(task);
    }

    // 3. Update task (toggle completed or change title)
    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id, @RequestBody Task task) {
        return taskService.updateTask(id, task);
    }

    // 4. Delete task
    @DeleteMapping("/{id}")
    public String deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
        return "Task deleted successfully with id: " + id;
    }
}
