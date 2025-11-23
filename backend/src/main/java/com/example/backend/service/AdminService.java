package com.example.backend.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.model.Admin;
import com.example.backend.repository.AdminRepository;

@Service
public class AdminService {

	@Autowired
	private AdminRepository adminRepository;
	
	public Admin adminLogin(String username, String password) {
		Optional<Admin> admin = adminRepository.findByUsername(username);
		if (admin.isPresent() && admin.get().getPassword().equals(password)) {
			return admin.get();
		}
		
		return null;
	}
	
	public Admin createAdmin(Admin admin) {
		return adminRepository.save(admin);
	}
	
	public void deleteAdmin(Long id) {
		adminRepository.deleteById(id);
	}
}
