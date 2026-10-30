package com.skyline.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

// CORS is now configured in SecurityConfig for Spring Security compatibility
@Configuration
public class WebConfig implements WebMvcConfigurer {
    // Additional MVC configuration can be added here if needed
}
