from rest_framework.routers import DefaultRouter
from pessoas.views.pessoa_view import PessoaViewSet

router = DefaultRouter()
router.register('pessoas', PessoaViewSet)

urlpatterns = router.urls