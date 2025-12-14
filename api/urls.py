from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PostViewSet, CommentViewSet, LikeViewSet, FeedView, FollowUnfollowView, ProfileView,RegisterView

router = DefaultRouter()
router = DefaultRouter()
router.register('posts', PostViewSet, basename='posts')
router.register('comments', CommentViewSet, basename='comments')
router.register('likes', LikeViewSet, basename='likes')

urlpatterns = [
    path('', include(router.urls)),
    path('feed/', FeedView.as_view()),
    path('me/', ProfileView.as_view()),
    path('follow/<int:user_id>/', FollowUnfollowView.as_view()),
    path('register/', RegisterView.as_view()),
]
