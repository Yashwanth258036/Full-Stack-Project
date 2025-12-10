package com.example.taskflow;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByStatus(TaskStatus status);
    List<Task> findByAssignee(String assignee);
    List<Task> findByTitleContainingIgnoreCase(String title);
    
    @Query("SELECT t FROM Task t WHERE (:status IS NULL OR t.status = :status) AND (:assignee IS NULL OR t.assignee = :assignee)")
    List<Task> findByStatusAndAssignee(@Param("status") TaskStatus status, @Param("assignee") String assignee);
}
