package com.mu.miniloginbackend;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class LoginController {

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody User user) {
        boolean pass = "admin".equals(user.getUsername()) && "123456".equals(user.getPassword());

        if (pass) {
            return ResponseEntity.ok(Map.of(
                    "ok", true,
                    "message", "Login Successful!",
                    "username", user.getUsername()

            ));
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "ok", false,
                    "message", "Invalid username or password."
            ));
        }
    }
}
