package com.skyline.user;

import com.skyline.user.dto.LoginRequest;
import com.skyline.user.dto.LoginResponse;
import com.skyline.user.dto.UserRegistrationRequest;
import com.skyline.user.dto.UserResponse;

import java.util.Optional;

public interface UserService {

    UserResponse register(UserRegistrationRequest request);

    LoginResponse authenticate(LoginRequest request);

    Optional<UserResponse> getCurrentUser(String token);

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}