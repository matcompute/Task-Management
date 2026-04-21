from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from tasks.views import TaskViewSet, current_user, list_users, register, login, health

router = DefaultRouter()
router.register(r'tasks', TaskViewSet, basename='task')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/health/', health),
    path('api/auth/register/', register),
    path('api/auth/login/', login),
    path('api/auth/me/', current_user),
    path('api/auth/refresh/', TokenRefreshView.as_view()),
    path('api/users/', list_users),
    path('api/', include(router.urls)),
]
