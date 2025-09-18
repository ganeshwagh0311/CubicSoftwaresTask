package com.example.OTP.service;

import com.example.OTP.UserEntity.User;
import com.example.OTP.UserRepository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Random;

@Service
public class OtpService {

    private final UserRepository userRepository;

    public OtpService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public void generateOtp(String mobile) {
        String otp = String.valueOf(new Random().nextInt(900000) + 100000);

        // Check if user exists
        User user = userRepository.findByMobile(mobile)
                .orElseGet(() -> {
                    User newUser = new User();
                    newUser.setMobile(mobile);
                    return newUser;
                });

        user.setOtp(otp);
        userRepository.save(user);

        System.out.println("OTP for " + mobile + " is: " + otp);
    }

    public boolean validateOtp(String mobile, String otp) {
        return userRepository.findByMobile(mobile)
                .map(user -> otp.equals(user.getOtp()))
                .orElse(false);
    }
}
