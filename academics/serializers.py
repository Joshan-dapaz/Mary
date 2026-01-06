# backend/academics/serializers.py
from rest_framework import serializers
from .models import Student, Subject, Result
from django.contrib.auth.models import User

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = ['id', 'registration_number', 'first_name', 'last_name', 'current_class']

class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = ['id', 'name', 'code']

class ResultSerializer(serializers.ModelSerializer):
    subject_name = serializers.ReadOnlyField(source='subject.name')
    student_name = serializers.ReadOnlyField(source='student.first_name')
    rank = serializers.SerializerMethodField() # This calculates the position

    class Meta:
        model = Result
        fields = ['id', 'student', 'student_name', 'subject', 'subject_name', 'score', 'grade', 'rank', 'exam_type', 'year']

    def get_rank(self, obj):
        # 1. Get all results for this specific subject, year, and exam type
        class_results = Result.objects.filter(
            subject=obj.subject, 
            exam_type=obj.exam_type,
            year=obj.year
        ).order_by('-score') # Order highest score to lowest
        
        # 2. Convert to a list to find the index
        rank_list = [r.id for r in class_results]
        
        # 3. Return the position (index + 1 because index starts at 0)
        return rank_list.index(obj.id) + 1
    
class TeacherSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        # This creates a user with an encrypted password
        user = User.objects.create_user(**validated_data)
        return user