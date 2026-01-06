# backend/academics/models.py
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

class Student(models.Model):
    registration_number = models.CharField(max_length=20, unique=True)
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    # e.g., "Class 4", "Nursery"
    current_class = models.CharField(max_length=20) 
    
    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.registration_number})"

class Subject(models.Model):
    name = models.CharField(max_length=50) # e.g., Mathematics, English
    code = models.CharField(max_length=10, unique=True) # e.g., MATH101

    def __str__(self):
        return self.name

class Result(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='results')
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    score = models.FloatField(validators=[MinValueValidator(0), MaxValueValidator(100)])
    exam_type = models.CharField(max_length=20, default="Annual") # Mid-term, Annual
    year = models.IntegerField(default=2024)
    
    # These will be auto-filled
    grade = models.CharField(max_length=2, blank=True) 
    
    class Meta:
        unique_together = ['student', 'subject', 'exam_type', 'year']

    def save(self, *args, **kwargs):
        # --- AUTO-GRADING LOGIC ---
        # This runs automatically every time you save a result
        if self.score >= 80:
            self.grade = 'A'
        elif self.score >= 60:
            self.grade = 'B'
        elif self.score >= 40:
            self.grade = 'C'
        elif self.score >= 20:
            self.grade = 'D'
        else:
            self.grade = 'F'
        
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.student} - {self.subject}: {self.score} ({self.grade})"