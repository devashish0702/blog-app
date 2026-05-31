package com.blogapp.blogapp.service;

import com.blogapp.blogapp.entity.BlogEntity;
import com.blogapp.blogapp.repository.BlogRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BlogServiceImpl implements BlogService {

    private final BlogRepository blogRepository;


    public BlogServiceImpl(BlogRepository blogRepository) {
        this.blogRepository = blogRepository;
    }

    @Override
    public BlogEntity createdBlog(BlogEntity blog) {
        blog.setCreatedAt(LocalDateTime.now());
        blog.setUpdatedAt(LocalDateTime.now());

        return blogRepository.save(blog);
    }

    @Override
    public List<BlogEntity> getAllBlog() {
        return blogRepository.findAll();
    }

    @Override
    public BlogEntity getBlogById(Long id) {
        return blogRepository.findById(id).orElseThrow(()-> new RuntimeException("blog not found"));
    }

    @Override
    public BlogEntity updateBlog(Long id, BlogEntity blog) {
        BlogEntity existingBlog =  blogRepository.findById(id).orElseThrow(()-> new RuntimeException("blog not found"));

        existingBlog.setTitle(blog.getTitle());
        existingBlog.setContent(blog.getContent());
        existingBlog.setUpdatedAt(LocalDateTime.now());
        return blogRepository.save(existingBlog);

    }

    @Override
    public void deleteBlog(Long id) {
        BlogEntity blog = blogRepository.findById(id).orElseThrow(()-> new RuntimeException("blog not found"));
        blogRepository.delete(blog);
    }
}
