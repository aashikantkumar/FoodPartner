# Backend Configuration Required

## Issue

The registration endpoint `/auth/register-food-partner` is returning "Access Denied !! Full authentication is required to access this resource" which indicates it's protected by Spring Security.

## Solution

Your Spring Security configuration needs to allow public access to registration and login endpoints.

### Required Spring Security Configuration

```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors().and() // Enable CORS
            .csrf().disable() // Disable CSRF for API
            .authorizeHttpRequests(authz -> authz
                .requestMatchers("/auth/login").permitAll()           // Allow login
                .requestMatchers("/auth/register-food-partner").permitAll() // Allow registration
                .requestMatchers("/auth/**").permitAll()              // Allow all auth endpoints
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll() // Allow preflight requests
                .anyRequest().authenticated()                         // Protect other endpoints
            )
            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            );

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOriginPatterns(Arrays.asList("*")); // Allow all origins in dev
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
```

### Alternative: Add @PreAuthorize to Controller

If you can't change the global config, add this annotation to your registration method:

```java
@PostMapping("/register-food-partner")
@PreAuthorize("permitAll()") // This allows public access
public ResponseEntity<Object> registerFoodPartner(@RequestBody Users user) {
    // Your existing code
}
```

## Current Error

```
500 Internal Server Error
Access Denied !! Full authentication is required to access this resource
```

This means the endpoint is protected and needs the above configuration changes.
