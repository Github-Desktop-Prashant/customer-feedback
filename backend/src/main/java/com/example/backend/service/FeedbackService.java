package com.example.backend.service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.model.Feedback;
import com.example.backend.model.User;
import com.example.backend.repository.FeedbackRepository;
import com.example.backend.repository.UserRepository;

@Service
public class FeedbackService {

    @Autowired
    private FeedbackRepository feedbackRepository;

    @Autowired
    private UserRepository userRepository;

    // ===================== USER METHODS =======================

    // 1. View existing feedback (by user)
    public Optional<Feedback> getFeedbackByUserId(Long userId) {
        return feedbackRepository.findByUserId(userId);
    }

    // 2. Add or update feedback (by user)
    public Feedback submitOrUpdateFeedback(String comment, Long userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));

        Optional<Feedback> existingUser = feedbackRepository.findByUserId(userId);

        Feedback feedback;
        if (existingUser.isPresent()) {
            // Update existing feedback
            feedback = existingUser.get();
            feedback.setComment(comment);
            feedback.setDate(LocalDate.now());
        } else {
            // Create new feedback
            feedback = new Feedback();
            feedback.setComment(comment);
            feedback.setDate(LocalDate.now());
            feedback.setUser(user);
        }

        return feedbackRepository.save(feedback);
    }

    // ===================== ADMIN METHODS =======================

    // Get all feedbacks
    public List<Feedback> getAllFeedbacks() {
        return feedbackRepository.findAll();
    }

    // Get feedback by ID
    public Optional<Feedback> getFeedbackById(Long feedbackId) {
        return feedbackRepository.findById(feedbackId);
    }

    // Update feedback by ID
    public Feedback updateFeedbackAsAdmin(Long feedbackId, String newComment) {
        Feedback existing = feedbackRepository.findById(feedbackId).orElseThrow(() -> new RuntimeException("Feedback not found"));

        existing.setComment(newComment);
        existing.setDate(LocalDate.now());

        return feedbackRepository.save(existing);
    }

    // Delete feedback by ID
    public void deleteFeedbackAsAdmin(Long feedbackId) {
        feedbackRepository.deleteById(feedbackId);
    }
}
