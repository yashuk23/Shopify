package com.yash.Shopify.controller;
import com.yash.Shopify.model.Product;
import com.yash.Shopify.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import org.springframework.http.HttpStatus;

@RequestMapping("/api")
@CrossOrigin
@RestController
public class ProductController
{
    @Autowired
    private ProductService service;
    @RequestMapping("/")

    public String greet()
    {
        return "Shopify App";
    }

    @GetMapping("/products")
    public List<Product> getAllProducts()
    {
        return service.getAllProducts();
    }

    @GetMapping("/products/{id}")
    public Product getProduct(@PathVariable int id)
    {
        return service.getProductById(id);
    }

    @PostMapping("/product")
    public Product addProduct(@RequestPart Product product, @RequestPart MultipartFile imageFile) throws IOException
    {
            return service.addProduct(product,imageFile);
    }

    @PutMapping("/product/{id}")
    public Product updateProduct(@PathVariable int id, @RequestPart Product product, @RequestPart(required = false) MultipartFile imageFile) throws IOException
    {
        return service.updateProduct(id, product, imageFile);
    }

    @DeleteMapping("/product/{id}")
    public void deleteProduct(@PathVariable int id)
    {
        service.deleteProduct(id);
    }

    @GetMapping("/product/{imageId}/image")
    public ResponseEntity<byte[]> getImageByProductId(@PathVariable int imageId)
    {
        Product product=service.getProductById(imageId);
        byte [] imageFile=product.getImagedata();

        return ResponseEntity
                .ok()
                .contentType(MediaType.valueOf(product.getImageType()))
                .body(imageFile);
    }

    @GetMapping("/products/search")
    public ResponseEntity<List<Product>> searchbyProductName(@RequestParam String name)
    {
        List<Product> productList=service.searchProduct(name);
        return new ResponseEntity<>(productList,HttpStatus.OK);
    }
}
