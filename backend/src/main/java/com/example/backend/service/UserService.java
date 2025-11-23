package com.example.backend.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.backend.model.User;
import com.example.backend.repository.UserRepository;

@Service
public class UserService {

	@Autowired private UserRepository userRepository;
	@Autowired private PasswordEncoder passwordEncoder;
	
	public User userLogin(String username, String rawPassword) {
		Optional<User> user = userRepository.findByUsername(username);
		if (user.isPresent() && passwordEncoder.matches(rawPassword, user.get().getPassword())) {
			return user.get();
		}
		return null;	
	}
	
	public User createUser(User user) {
		Optional<User> existingUser = userRepository.findByUsername(user.getUsername());
	    if (existingUser.isPresent()) {
	        throw new RuntimeException("Username already exists");
	    }
		
		user.setPassword(passwordEncoder.encode(user.getPassword()));
		return userRepository.save(user);
	}
	
	public void deleteUser(Long id) {
		userRepository.deleteById(id);
	}
	
	public Optional<User> findUserById(Long id) {
	    return userRepository.findById(id);
	}
	
}
