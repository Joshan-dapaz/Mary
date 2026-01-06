# backend/academics/views.py
from rest_framework import viewsets
from .models import Student, Subject, Result
from .serializers import StudentSerializer, SubjectSerializer, ResultSerializer,TeacherSerializer
from django.contrib.auth.models import User

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    # This enables searching by name or reg number in the API
    search_fields = ['first_name', 'last_name', 'registration_number'] 

class SubjectViewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer

class ResultViewSet(viewsets.ModelViewSet):
    # 1. WE ADD THIS LINE BACK SO THE ROUTER DOESN'T CRASH
    queryset = Result.objects.all()
    serializer_class = ResultSerializer
    
    # 2. This function overrides the line above when we actually fetch data
    def get_queryset(self):
        # Start with all results
        queryset = Result.objects.all()
        
        # Check if the frontend is asking for a specific student
        student_id = self.request.query_params.get('student')
        
        # If yes, filter the list!
        if student_id:
            queryset = queryset.filter(student=student_id)
            
        return queryset
class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

    def get_queryset(self):
        # 1. Start with everyone
        queryset = Student.objects.all()
        
        # 2. Check if frontend is asking for a specific CLASS
        current_class = self.request.query_params.get('current_class')
        if current_class:
            queryset = queryset.filter(current_class=current_class)

        # 3. Check if frontend is SEARCHING by name (Parent Portal)
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(first_name__icontains=search) | queryset.filter(last_name__icontains=search)

        return queryset

class TeacherViewSet(viewsets.ModelViewSet):
    # This returns all users who are NOT superusers (assuming they are teachers)
    queryset = User.objects.filter(is_superuser=False)
    serializer_class = TeacherSerializer