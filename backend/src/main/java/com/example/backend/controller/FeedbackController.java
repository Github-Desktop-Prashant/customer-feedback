package com.example.backend.controller;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.backend.model.Feedback;
import com.example.backend.service.FeedbackService;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    @Autowired
    private FeedbackService feedbackService;

    // ======================== USER METHODS ========================

    // Get user's own feedback
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserFeedback(@PathVariable Long userId) {
        Optional<Feedback> feedback = feedbackService.getFeedbackByUserId(userId);
        if (feedback.isPresent()) {
            return new ResponseEntity<>(feedback.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }

    // Submit or update feedback (user)
    @PostMapping("/user/{userId}")
    public ResponseEntity<Feedback> submitOrUpdateFeedback(
            @PathVariable Long userId,
            @RequestBody Map<String, String> body) {
    	
        String comment = body.get("comment");
        Feedback saved = feedbackService.submitOrUpdateFeedback(comment, userId);

        // Check if this is a new feedback (optional logic depending on service behavior)
        HttpStatus status = (saved.getId() != null) ? HttpStatus.OK : HttpStatus.CREATED;

        return new ResponseEntity<>(saved, status);
    }

    // ======================== ADMIN METHODS ========================

    // Get all feedbacks
    @GetMapping("/admin")
    public ResponseEntity<List<Feedback>> getAllFeedbacks() {
        List<Feedback> feedbacks = feedbackService.getAllFeedbacks();
        return new ResponseEntity<>(feedbacks, HttpStatus.OK);
    }

    // Get feedback by ID
    @GetMapping("/admin/{feedbackId}")
    public ResponseEntity<Feedback> getFeedbackById(@PathVariable Long feedbackId) {
        Optional<Feedback> feedback = feedbackService.getFeedbackById(feedbackId);
        return feedback
                .map(f -> new ResponseEntity<>(f, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // Update feedback by ID (admin)
    @PutMapping("/admin/{feedbackId}")
    public ResponseEntity<Feedback> updateFeedbackAsAdmin(
            @PathVariable Long feedbackId,
            @RequestBody Map<String, String> body) {
        String newComment = body.get("comment");
        Feedback updated = feedbackService.updateFeedbackAsAdmin(feedbackId, newComment);
        return new ResponseEntity<>(updated, HttpStatus.OK);
    }

    // Delete feedback by ID (admin)
    @DeleteMapping("/admin/{feedbackId}")
    public ResponseEntity<Void> deleteFeedback(@PathVariable Long feedbackId) {
        feedbackService.deleteFeedbackAsAdmin(feedbackId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
