package com.example.educationims.controller;

import com.example.educationims.entity.Contact;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

    @PostMapping
    public ResponseEntity<String> submitContact(
            @RequestBody Contact contact) {

        System.out.println("=================================");
        System.out.println("       EDUCATION IMS CONTACT      ");
        System.out.println("=================================");
        System.out.println("Name    : " + contact.getName());
        System.out.println("Email   : " + contact.getEmail());
        System.out.println("Phone   : " + contact.getPhone());
        System.out.println("Subject : " + contact.getSubject());
        System.out.println("Message : " + contact.getMessage());
        System.out.println("=================================");

        return ResponseEntity.ok("Contact submitted successfully");
    }
}
