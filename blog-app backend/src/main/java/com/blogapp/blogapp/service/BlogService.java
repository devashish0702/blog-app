package com.blogapp.blogapp.service;

import com.blogapp.blogapp.entity.BlogEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface BlogService {
    BlogEntity createdBlog(BlogEntity blog);
    List<BlogEntity> getAllBlog();
    BlogEntity getBlogById(Long id);
    BlogEntity updateBlog(Long id, BlogEntity blog);

    void deleteBlog(Long id);

}
