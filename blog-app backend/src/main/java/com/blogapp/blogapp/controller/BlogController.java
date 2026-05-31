package com.blogapp.blogapp.controller;

import com.blogapp.blogapp.entity.BlogEntity;
import com.blogapp.blogapp.service.BlogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.RequestEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/blogs")
public class BlogController {

    @Autowired
    private BlogService blogService;

    public BlogController(BlogService blogService) {
        this.blogService = blogService;
    }

    // create post api
    @PostMapping("/create-blog")
    public BlogEntity CreateBlog(@RequestBody BlogEntity blogEntity){
        return blogService.createdBlog(blogEntity);
    }

    @GetMapping("/blog")
    public List<BlogEntity> findAll(){
        return blogService.getAllBlog();
    }

    @GetMapping("/{id}")
    public BlogEntity findBlogById(@PathVariable Long id){
        return blogService.getBlogById(id);
    }

    @PutMapping("/{id}")
    public BlogEntity updateBlogById( @PathVariable Long id ,@RequestBody BlogEntity blogEntity){
        return blogService.updateBlog(id,blogEntity);
    }

    @DeleteMapping("/{id}")
    public String deleteBlogById(@PathVariable Long id){
        blogService.deleteBlog(id);
        return "delete successfully";
    }

}
