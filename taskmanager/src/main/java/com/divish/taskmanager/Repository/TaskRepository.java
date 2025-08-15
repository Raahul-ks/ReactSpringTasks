package com.divish.taskmanager.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.divish.taskmanager.model.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {
}
