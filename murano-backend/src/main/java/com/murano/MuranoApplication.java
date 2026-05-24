package com.murano;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MuranoApplication {
    public static void main(String[] args) {
        SpringApplication.run(MuranoApplication.class, args);
        System.out.println("========================================");
        System.out.println(" Servidor corriendo en: http://localhost:8080");
        System.out.println("========================================");
    }
}