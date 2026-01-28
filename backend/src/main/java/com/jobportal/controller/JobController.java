package com.jobportal.controller;

import com.jobportal.entity.Job;
import com.jobportal.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "*", maxAge = 3600)
public class JobController {

    @Autowired
    private JobService jobService;

    @GetMapping
    public List<Job> getAllJobs(@RequestParam(required = false) String query) {
        if (query != null && !query.isEmpty()) {
            return jobService.searchJobs(query);
        }
        return jobService.getAllJobs();
    }

    @PostMapping
    @PreAuthorize("hasAuthority('RECRUITER') or hasAuthority('ADMIN')")
    public Job createJob(@RequestBody Job job) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return jobService.createJob(job, username);
    }

    @GetMapping("/my")
    @PreAuthorize("hasAuthority('RECRUITER')")
    public List<Job> getMyJobs() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return jobService.getJobsByRecruiter(username);
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('RECRUITER') or hasAuthority('ADMIN')")
    public ResponseEntity<?> deleteJob(@PathVariable Long id) {
        jobService.deleteJob(id);
        return ResponseEntity.ok().build();
    }
}
