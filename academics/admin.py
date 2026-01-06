# backend/academics/admin.py
from django.contrib import admin
from .models import Student, Subject, Result

@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('registration_number', 'first_name', 'last_name', 'current_class')
    search_fields = ('first_name', 'last_name', 'registration_number')
    list_filter = ('current_class',)

@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    list_display = ('name', 'code')

@admin.register(Result)
class ResultAdmin(admin.ModelAdmin):
    # These are the columns you see in the list
    list_display = ('student', 'subject', 'score', 'grade', 'exam_type', 'year')
    
    # These let you filter the list on the right side sidebar
    list_filter = ('subject', 'exam_type', 'year', 'student__current_class')
    
    # 'grade' is read-only because the system calculates it automatically
    readonly_fields = ('grade',)