package com.example.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import com.example.backend.model.Admin;
import com.example.backend.service.AdminService;

@Controller
@RequestMapping("/api/admin")
public class AdminController {

	@Autowired
	private AdminService adminService;

	@PostMapping
	public ResponseEntity<?> signup(@RequestBody Admin admin) {
		Admin createdAdmin = adminService.createAdmin(admin);
		return new ResponseEntity<>(createdAdmin, HttpStatus.CREATED);
	}

	@DeleteMapping("/id")
	public ResponseEntity<?> deleteAdmin(@PathVariable Long id) {
		adminService.deleteAdmin(id);
		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}

	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody Admin loginAdmin) {
		Admin admin = adminService.adminLogin(loginAdmin.getUsername(), loginAdmin.getPassword());

		if (admin != null) {
			return new ResponseEntity<>(admin, HttpStatus.OK);
		} else {
			return new ResponseEntity<>("Invalid username or password", HttpStatus.UNAUTHORIZED);
		}
	}

}
