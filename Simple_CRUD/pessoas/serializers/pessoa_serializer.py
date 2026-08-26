
from pessoas.models.pessoa import Pessoa
from pessoas.serializers.base_serializer import BaseSerializer

class PessoaSerializer(BaseSerializer):
    class Meta:
        model = Pessoa
        fields = '__all__'