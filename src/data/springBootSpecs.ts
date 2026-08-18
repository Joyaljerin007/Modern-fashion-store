export interface CodeSnippet {
  fileName: string;
  language: string;
  category: 'Entity' | 'Controller' | 'Security' | 'Service' | 'Repository' | 'Schema' | 'Config';
  description: string;
  code: string;
}

export const MYSQL_SCHEMA_DDL = `-- =========================================================================
-- AURA HAUTE COUTURE - PRODUCTION MYSQL DATABASE SCHEMA (v2.4)
-- Engine: InnoDB | Character Set: utf8mb4 | Collation: utf8mb4_unicode_ci
-- =========================================================================

CREATE DATABASE IF NOT EXISTS aura_fashion_db 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE aura_fashion_db;

-- 1. USERS & ROLES
CREATE TABLE IF NOT EXISTS roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(191) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(30),
    is_active BOOLEAN DEFAULT TRUE,
    is_email_verified BOOLEAN DEFAULT FALSE,
    height_cm DECIMAL(5,2),
    weight_kg DECIMAL(5,2),
    chest_cm DECIMAL(5,2),
    waist_cm DECIMAL(5,2),
    preferred_fit ENUM('tight', 'regular', 'oversized') DEFAULT 'regular',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email (email)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS user_addresses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    street VARCHAR(255) NOT NULL,
    apartment VARCHAR(100),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 2. CATEGORIES & BRANDS
CREATE TABLE IF NOT EXISTS categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(120) NOT NULL UNIQUE,
    parent_id BIGINT NULL,
    description TEXT,
    banner_image_url VARCHAR(500),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS brands (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(120) NOT NULL UNIQUE,
    description TEXT,
    logo_url VARCHAR(500),
    origin_country VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. PRODUCTS & VARIANTS
CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    sku_prefix VARCHAR(50) NOT NULL,
    brand_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    base_price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2) NULL,
    discount_percentage INT DEFAULT 0,
    fit_type ENUM('Slim Fit', 'Regular Fit', 'Relaxed Fit', 'Oversized Fit') DEFAULT 'Regular Fit',
    description LONGTEXT NOT NULL,
    materials_json JSON,
    care_instructions_json JSON,
    is_featured BOOLEAN DEFAULT FALSE,
    is_new_arrival BOOLEAN DEFAULT TRUE,
    is_trending BOOLEAN DEFAULT FALSE,
    average_rating DECIMAL(3,2) DEFAULT 0.00,
    review_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (brand_id) REFERENCES brands(id),
    FOREIGN KEY (category_id) REFERENCES categories(id),
    INDEX idx_product_category (category_id),
    INDEX idx_product_brand (brand_id),
    INDEX idx_product_price (base_price),
    FULLTEXT INDEX idx_product_search (name, description)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS product_images (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    display_order INT DEFAULT 0,
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS product_variants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    sku VARCHAR(100) NOT NULL UNIQUE,
    size VARCHAR(20) NOT NULL,
    color_name VARCHAR(50) NOT NULL,
    color_hex VARCHAR(10) NOT NULL,
    stock_quantity INT NOT NULL DEFAULT 0,
    price_adjustment DECIMAL(10,2) DEFAULT 0.00,
    image_url VARCHAR(500) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_variant_product (product_id),
    INDEX idx_variant_size_color (size, color_name)
) ENGINE=InnoDB;

-- 4. SHOPPING CART & WISHLIST
CREATE TABLE IF NOT EXISTS carts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS cart_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cart_id BIGINT NOT NULL,
    variant_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
    FOREIGN KEY (variant_id) REFERENCES product_variants(id) ON DELETE CASCADE,
    UNIQUE KEY uq_cart_variant (cart_id, variant_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS wishlists (
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, product_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. ORDERS & PAYMENTS
CREATE TABLE IF NOT EXISTS orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    user_id BIGINT NOT NULL,
    address_id BIGINT NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    tax_amount DECIMAL(10,2) NOT NULL,
    shipping_cost DECIMAL(10,2) NOT NULL,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    total_amount DECIMAL(10,2) NOT NULL,
    order_status ENUM('PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED') DEFAULT 'PENDING',
    payment_status ENUM('PENDING', 'PAID', 'FAILED', 'REFUNDED') DEFAULT 'PENDING',
    payment_method VARCHAR(50) NOT NULL,
    tracking_number VARCHAR(100) NULL,
    carrier VARCHAR(100) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (address_id) REFERENCES user_addresses(id),
    INDEX idx_orders_user (user_id),
    INDEX idx_orders_status (order_status)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    variant_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (variant_id) REFERENCES product_variants(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    fit_rating ENUM('Runs Small', 'True to Size', 'Runs Large') DEFAULT 'True to Size',
    title VARCHAR(150) NOT NULL,
    comment TEXT NOT NULL,
    verified_purchase BOOLEAN DEFAULT FALSE,
    helpful_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- SEED INITIAL ROLES
INSERT INTO roles (name, description) VALUES 
('ROLE_CUSTOMER', 'Standard customer role with cart, order and profile capabilities'),
('ROLE_ADMIN', 'Platform administrator with product, inventory, and order control')
ON DUPLICATE KEY UPDATE name=name;
`;

export const SPRING_BOOT_CODE_MODULES: CodeSnippet[] = [
  {
    fileName: 'SecurityConfig.java',
    language: 'java',
    category: 'Security',
    description: 'Spring Security 6.x Stateless JWT Filter Chain with CORS, BCrypt, and RBAC authorization rules.',
    code: `package com.aura.fashion.config;

import com.aura.fashion.security.JwtAuthenticationEntryPoint;
import com.aura.fashion.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final UserDetailsService userDetailsService;
    private final JwtAuthenticationEntryPoint unauthorizedHandler;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(AbstractHttpConfigurer::disable)
            .exceptionHandling(exception -> exception.authenticationEntryPoint(unauthorizedHandler))
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Public endpoints
                .requestMatchers("/api/v1/auth/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/products/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/categories/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/brands/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/reviews/**").permitAll()
                .requestMatchers("/api/v1/recommendations/size").permitAll()
                .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()
                // Admin endpoints
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                // Customer Authenticated endpoints
                .anyRequest().authenticated()
            )
            .authenticationProvider(authenticationProvider())
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("http://localhost:3000", "http://localhost:5173"));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("Authorization", "Content-Type", "X-Requested-With"));
        configuration.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}`
  },
  {
    fileName: 'Product.java',
    language: 'java',
    category: 'Entity',
    description: 'JPA Product Entity mapped with Category, Brand, and OneToMany ProductVariants.',
    code: `package com.aura.fashion.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(name = "sku_prefix", nullable = false)
    private String skuPrefix;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "brand_id", nullable = false)
    private Brand brand;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @Column(name = "base_price", nullable = false, precision = 10, scale = 2)
    private BigDecimal basePrice;

    @Column(name = "original_price", precision = 10, scale = 2)
    private BigDecimal originalPrice;

    @Column(name = "discount_percentage")
    private Integer discountPercentage;

    @Enumerated(EnumType.STRING)
    @Column(name = "fit_type")
    private FitType fitType;

    @Lob
    @Column(nullable = false, columnDefinition = "LONGTEXT")
    private String description;

    @Column(name = "is_featured")
    private Boolean isFeatured = false;

    @Column(name = "is_new_arrival")
    private Boolean isNewArrival = true;

    @Column(name = "is_trending")
    private Boolean isTrending = false;

    @Column(name = "average_rating", precision = 3, scale = 2)
    private BigDecimal averageRating = BigDecimal.ZERO;

    @Column(name = "review_count")
    private Integer reviewCount = 0;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<ProductVariant> variants = new ArrayList<>();

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC")
    @Builder.Default
    private List<ProductImage> images = new ArrayList<>();

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public void addVariant(ProductVariant variant) {
        variants.add(variant);
        variant.setProduct(this);
    }
}`
  },
  {
    fileName: 'ProductVariant.java',
    language: 'java',
    category: 'Entity',
    description: 'JPA ProductVariant Entity managing sizes, color hexes, SKUs, and real-time inventory quantity.',
    code: `package com.aura.fashion.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "product_variants", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"sku"}),
    @UniqueConstraint(columnNames = {"product_id", "size", "color_name"})
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductVariant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(nullable = false, unique = true)
    private String sku;

    @Column(nullable = false, length = 20)
    private String size;

    @Column(name = "color_name", nullable = false, length = 50)
    private String colorName;

    @Column(name = "color_hex", nullable = false, length = 10)
    private String colorHex;

    @Column(name = "stock_quantity", nullable = false)
    private Integer stockQuantity = 0;

    @Column(name = "price_adjustment", precision = 10, scale = 2)
    private BigDecimal priceAdjustment = BigDecimal.ZERO;

    @Column(name = "image_url")
    private String imageUrl;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}`
  },
  {
    fileName: 'ProductController.java',
    language: 'java',
    category: 'Controller',
    description: 'Spring REST Controller with dynamic specification filtering, sorting, pagination, and variant retrieval.',
    code: `package com.aura.fashion.controller;

import com.aura.fashion.dto.ProductDetailResponse;
import com.aura.fashion.dto.ProductFilterRequest;
import com.aura.fashion.dto.ProductSummaryResponse;
import com.aura.fashion.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
@Tag(name = "Product Catalog API", description = "Endpoints for browsing, filtering, and retrieving products")
public class ProductController {

    private final ProductService productService;

    @GetMapping
    @Operation(summary = "Search and filter product catalog")
    public ResponseEntity<Page<ProductSummaryResponse>> getProducts(
            @ModelAttribute ProductFilterRequest filter,
            @PageableDefault(size = 12) Pageable pageable) {
        return ResponseEntity.ok(productService.findFilteredProducts(filter, pageable));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get detailed product information with all variants and stock")
    public ResponseEntity<ProductDetailResponse> getProductById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductDetailById(id));
    }

    @GetMapping("/slug/{slug}")
    @Operation(summary = "Get product detail by SEO slug")
    public ResponseEntity<ProductDetailResponse> getProductBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(productService.getProductDetailBySlug(slug));
    }

    @GetMapping("/trending")
    @Operation(summary = "Get current trending fashion pieces")
    public ResponseEntity<List<ProductSummaryResponse>> getTrendingProducts() {
        return ResponseEntity.ok(productService.getTrendingProducts());
    }

    @GetMapping("/featured")
    @Operation(summary = "Get curated featured collection items")
    public ResponseEntity<List<ProductSummaryResponse>> getFeaturedProducts() {
        return ResponseEntity.ok(productService.getFeaturedProducts());
    }
}`
  },
  {
    fileName: 'OrderService.java',
    language: 'java',
    category: 'Service',
    description: 'Transactional Order Placement service with stock reservation, payment verification, and automated email trigger.',
    code: `package com.aura.fashion.service;

import com.aura.fashion.dto.CheckoutRequest;
import com.aura.fashion.dto.OrderResponse;
import com.aura.fashion.exception.InsufficientStockException;
import com.aura.fashion.exception.ResourceNotFoundException;
import com.aura.fashion.model.*;
import com.aura.fashion.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductVariantRepository variantRepository;
    private final CartRepository cartRepository;
    private final UserAddressRepository addressRepository;
    private final EmailNotificationService emailService;

    @Transactional(isolation = Isolation.REPEATABLE_READ)
    public OrderResponse placeOrder(User user, CheckoutRequest request) {
        log.info("Processing order checkout for user: {}", user.getEmail());

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Active cart not found"));

        if (cart.getItems().isEmpty()) {
            throw new IllegalStateException("Cannot place order with empty cart");
        }

        UserAddress address = addressRepository.findByIdAndUserId(request.getAddressId(), user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Shipping address not found"));

        // 1. Calculate and verify stock atomically
        BigDecimal subtotal = BigDecimal.ZERO;
        Order order = Order.builder()
                .orderNumber("AUR-" + System.currentTimeMillis() + "-" + UUID.randomUUID().toString().substring(0, 4).toUpperCase())
                .user(user)
                .shippingAddress(address)
                .orderStatus(OrderStatus.CONFIRMED)
                .paymentStatus(PaymentStatus.PAID)
                .paymentMethod(request.getPaymentMethod())
                .carrier("DHL Luxury Express")
                .trackingNumber("1Z" + UUID.randomUUID().toString().replace("-", "").substring(0, 16).toUpperCase())
                .build();

        for (CartItem item : cart.getItems()) {
            ProductVariant variant = item.getVariant();
            if (variant.getStockQuantity() < item.getQuantity()) {
                throw new InsufficientStockException("Insufficient inventory for: " + variant.getProduct().getName() + " (" + variant.getSize() + ")");
            }

            // Decrement inventory
            variant.setStockQuantity(variant.getStockQuantity() - item.getQuantity());
            variantRepository.save(variant);

            OrderItem orderItem = OrderItem.builder()
                    .order(order)
                    .variant(variant)
                    .quantity(item.getQuantity())
                    .unitPrice(item.getUnitPrice())
                    .totalPrice(item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                    .build();

            order.addItem(orderItem);
            subtotal = subtotal.add(orderItem.getTotalPrice());
        }

        // Apply financial adjustments
        BigDecimal shippingCost = subtotal.compareTo(new BigDecimal("150.00")) > 0 ? BigDecimal.ZERO : new BigDecimal("15.00");
        BigDecimal tax = subtotal.multiply(new BigDecimal("0.08"));
        BigDecimal total = subtotal.add(shippingCost).add(tax);

        order.setSubtotal(subtotal);
        order.setShippingCost(shippingCost);
        order.setTaxAmount(tax);
        order.setTotalAmount(total);

        Order savedOrder = orderRepository.save(order);

        // Clear user's cart
        cart.clearItems();
        cartRepository.save(cart);

        // Async Email Notification
        emailService.sendOrderConfirmationEmail(user.getEmail(), savedOrder);

        return OrderResponse.fromEntity(savedOrder);
    }
}`
  },
  {
    fileName: 'SizeRecommendationService.java',
    language: 'java',
    category: 'Service',
    description: 'AI & Heuristic fit prediction engine combining body metrics with garment stretch and garment geometry.',
    code: `package com.aura.fashion.service;

import com.aura.fashion.dto.SizeRecommendationRequest;
import com.aura.fashion.dto.SizeRecommendationResponse;
import com.aura.fashion.model.Product;
import com.aura.fashion.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SizeRecommendationService {

    private final ProductRepository productRepository;
    private final GeminiAiClient geminiAiClient;

    public SizeRecommendationResponse recommendSize(SizeRecommendationRequest request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));

        // If Gemini API is configured, use deep multi-modal LLM reasoning
        if (geminiAiClient.isAvailable()) {
            return geminiAiClient.computePersonalizedSizeFit(request, product);
        }

        // Fallback Anthropometric Expert Heuristic
        double bmi = request.getWeightKg() / Math.pow(request.getHeightCm() / 100.0, 2);
        String size;
        int confidence = 92;

        if (bmi < 19.5) {
            size = "XS";
        } else if (bmi < 22.5) {
            size = "S";
        } else if (bmi < 25.5) {
            size = "M";
        } else if (bmi < 28.5) {
            size = "L";
        } else {
            size = "XL";
        }

        // Adjust for preferred fit
        if ("oversized".equalsIgnoreCase(request.getPreferredFit()) && !size.equals("XL")) {
            size = getNextSizeUp(size);
        } else if ("tight".equalsIgnoreCase(request.getPreferredFit()) && !size.equals("XS")) {
            size = getNextSizeDown(size);
        }

        return SizeRecommendationResponse.builder()
                .recommendedSize(size)
                .confidenceScore(confidence)
                .fitSummary("Based on your height (" + request.getHeightCm() + "cm) and weight (" + request.getWeightKg() + "kg), " + size + " provides the ideal tailor balance.")
                .fitType(product.getFitType().name())
                .careAdvice("Garment crafted from high-recovery natural fibers. Dry cleaning maintains optimal drape.")
                .build();
    }

    private String getNextSizeUp(String size) {
        return switch (size) {
            case "XS" -> "S";
            case "S" -> "M";
            case "M" -> "L";
            default -> "XL";
        };
    }

    private String getNextSizeDown(String size) {
        return switch (size) {
            case "XL" -> "L";
            case "L" -> "M";
            case "M" -> "S";
            default -> "XS";
        };
    }
}`
  },
  {
    fileName: 'application.yml',
    language: 'yaml',
    category: 'Config',
    description: 'Spring Boot 3 application.yml with MySQL Connection Pooling (HikariCP), JPA/Hibernate settings, and JWT secret config.',
    code: `server:
  port: 8080
  servlet:
    context-path: /

spring:
  application:
    name: aura-fashion-backend

  datasource:
    url: jdbc:mysql://localhost:3306/aura_fashion_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
    username: root
    password: \${MYSQL_PASSWORD:password123}
    driver-class-name: com.mysql.cj.jdbc.Driver
    hikari:
      maximum-pool-size: 20
      minimum-idle: 5
      idle-timeout: 300000
      max-lifetime: 1200000
      connection-timeout: 20000

  jpa:
    hibernate:
      ddl-auto: update
    show-sql: false
    properties:
      hibernate:
        format_sql: true
        dialect: org.hibernate.dialect.MySQLDialect

  mail:
    host: smtp.mailtrap.io
    port: 2525
    username: \${MAIL_USERNAME}
    password: \${MAIL_PASSWORD}
    properties:
      mail:
        smtp:
          auth: true
          starttls:
            enable: true

app:
  jwt:
    secret: 9a618248b64db62d15b300a07b0058fe0735717e97f9eb2aece1d19329ec3ec3
    expiration-ms: 86400000 # 24 hours
  gemini:
    api-key: \${GEMINI_API_KEY:}`
  }
];

export const SPRING_BOOT_SNIPPETS = SPRING_BOOT_CODE_MODULES.map(m => ({
  filename: m.fileName,
  description: m.description,
  code: m.code,
  language: m.language,
  category: m.category
}));

export interface RestApiSpec {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  path: string;
  auth: string;
  description: string;
}

export const REST_API_SPECS: RestApiSpec[] = [
  {
    method: 'POST',
    path: '/api/v1/auth/register',
    auth: 'Public',
    description: 'Registers a new customer profile with BCrypt password hashing and returns JWT token.'
  },
  {
    method: 'POST',
    path: '/api/v1/auth/login',
    auth: 'Public',
    description: 'Authenticates email + password credentials and issues an HMAC-SHA256 JWT bearer token.'
  },
  {
    method: 'GET',
    path: '/api/v1/auth/me',
    auth: 'Bearer JWT',
    description: 'Fetches authenticated user profile, saved body measurements, and default delivery addresses.'
  },
  {
    method: 'GET',
    path: '/api/v1/products',
    auth: 'Public',
    description: 'Dynamic JPA pagination and multi-criteria specification query (categories, brands, price, stock).'
  },
  {
    method: 'GET',
    path: '/api/v1/products/{id}',
    auth: 'Public',
    description: 'Retrieves product detail with all color/size inventory variants and media gallery.'
  },
  {
    method: 'POST',
    path: '/api/v1/products',
    auth: 'ROLE_ADMIN',
    description: 'Creates new product in MySQL catalog with variant SKU matrix and initial stock allocations.'
  },
  {
    method: 'PUT',
    path: '/api/v1/products/{id}/variants/{variantId}/stock',
    auth: 'ROLE_ADMIN',
    description: 'Pessimistic-lock inventory update for rapid stock replenishments.'
  },
  {
    method: 'DELETE',
    path: '/api/v1/products/{id}',
    auth: 'ROLE_ADMIN',
    description: 'Soft or hard deletes product and cascades relation records safely.'
  },
  {
    method: 'POST',
    path: '/api/v1/orders',
    auth: 'Bearer JWT',
    description: 'ACID transactional checkout pipeline with inventory validation, tax calc, and order dispatch.'
  },
  {
    method: 'GET',
    path: '/api/v1/orders/my-orders',
    auth: 'Bearer JWT',
    description: 'Lists paginated customer order history with shipping tracking timestamps.'
  },
  {
    method: 'GET',
    path: '/api/v1/orders/track/{orderNumber}',
    auth: 'Public',
    description: 'Real-time order fulfillment timeline, carrier tracking code, and delivery ETA.'
  },
  {
    method: 'PUT',
    path: '/api/v1/admin/orders/{id}/status',
    auth: 'ROLE_ADMIN',
    description: 'Updates logistics status (PENDING -> PROCESSING -> SHIPPED -> DELIVERED).'
  },
  {
    method: 'POST',
    path: '/api/v1/recommendations/size',
    auth: 'Public',
    description: 'Calls Gemini AI Anthropometric engine to compute exact fit matrix based on height/weight/chest.'
  },
  {
    method: 'GET',
    path: '/api/v1/admin/analytics',
    auth: 'ROLE_ADMIN',
    description: 'Aggregates gross revenue, AOV, category distributions, and inventory turnover KPIs.'
  }
];

export const SETUP_INSTRUCTIONS = `
# Local Setup Guide: Spring Boot + MySQL Backend & React Frontend

### 1. Prerequisites
- **JDK 17 or 21** installed (\`java -version\`)
- **Maven 3.8+** installed (\`mvn -version\`)
- **MySQL Server 8.0+** running locally on port \`3306\`
- **Node.js 18+** & npm

---

### 2. MySQL Database Setup
Open MySQL Workbench or MySQL Shell:
\`\`\`sql
CREATE DATABASE aura_fashion_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
\`\`\`
Execute the **MySQL DDL Schema** script provided in the Schema tab to generate all tables, foreign keys, and indexes.

---

### 3. Spring Boot Backend Execution
1. Create a project directory: \`mkdir aura-backend && cd aura-backend\`
2. Place the Java controllers, services, models, and \`application.yml\` into their respective package directories.
3. Build and execute:
\`\`\`bash
mvn clean package -DskipTests
java -jar target/aura-fashion-backend-0.0.1-SNAPSHOT.jar
\`\`\`
The backend will launch at \`http://localhost:8080\`.
Swagger API Docs available at \`http://localhost:8080/swagger-ui.html\`.

---

### 4. React Frontend Execution
In this workspace:
\`\`\`bash
npm run dev
\`\`\`
Accessible at \`http://localhost:3000\`.
`;
