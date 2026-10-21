package com.example.educationims.repository;

import com.example.educationims.entity.ImsUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ImsUserRepository extends JpaRepository<ImsUser, Long> {
    boolean existsByEmail(String email);

    Optional<ImsUser> findByEmail(String email);
}