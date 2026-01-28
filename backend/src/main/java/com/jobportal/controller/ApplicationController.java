package com.jobportal.controller;

import com.jobportal.entity.Application;
import com.jobportal.entity.ApplicationStatus;
import com.jobportal.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @PostMapping("/{jobId}")
    @PreAuthorize("hasAuthority('JOB_SEEKER')")
    public Application applyJob(@PathVariable Long jobId, @RequestBody Map<String, String> request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return applicationService.applyForJob(jobId, username, request.get("resumeUrl"));
    }

    @GetMapping("/my")
    @PreAuthorize("hasAuthority('JOB_SEEKER')")
    public List<Application> getMyApplications() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return applicationService.getMyApplications(username);
    }

    @GetMapping("/job/{jobId}")
    @PreAuthorize("hasAuthority('RECRUITER') or hasAuthority('ADMIN')")
    public List<Application> getApplicationsByJob(@PathVariable Long jobId) {
        return applicationService.getApplicationsForJob(jobId);
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAuthority('RECRUITER') or hasAuthority('ADMIN')")
    public Application updateStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        ApplicationStatus status = ApplicationStatus.valueOf(request.get("status"));
        return applicationService.updateStatus(id, status);
    }
}
