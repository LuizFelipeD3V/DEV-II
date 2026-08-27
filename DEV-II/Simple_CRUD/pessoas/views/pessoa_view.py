
from pessoas.models.pessoa import Pessoa
from pessoas.serializers.pessoa_serializer import PessoaSerializer
from pessoas.views.base_view import BaseViewSet

class PessoaViewSet(BaseViewSet):
    serializer_class = PessoaSerializer
    queryset = Pessoa.objects.all()