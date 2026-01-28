package com.jobportal.service;

import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    public List<Job> searchJobs(String query) {
        return jobRepository.findByTitleContainingIgnoreCaseOrCompanyContainingIgnoreCase(query, query);
    }

    public Job createJob(Job job, String username) {
        User recruiter = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        job.setRecruiter(recruiter);
        job.setPostedDate(LocalDate.now());
        return jobRepository.save(job);
    }

    public List<Job> getJobsByRecruiter(String username) {
        User recruiter = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return jobRepository.findByRecruiterId(recruiter.getId());
    }

    public void deleteJob(Long jobId) {
        jobRepository.deleteById(jobId);
    }
}
