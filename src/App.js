import { Container } from './components/Container';
import { Header } from './components/Header';
import { Navbar } from './components/Navbar';
import { Intro } from './components/Intro';
import { Section } from './components/Section';
import { Card } from './components/Card';
import { Footer } from './components/Footer'

import './styles/global.css'

import kika from './imgs/kika.jpg'
import kira from './imgs/kira.jpg'
import kiara from './imgs/kiara.jpg'

function App() {
  return (
    <div className="App">
      <Container>
        <Header titulo={'Patinhas do Amor'} />
      </Container>
      <Container>
        <Navbar />
      </Container>
      <Container>
        <Intro subtitulo='Adoção Responsável!'>
          Somos uma equipe apaixonada pelo bem-estar animal, dedicada a encontrar novos lares para cães e gatos que merecem uma segunda chance. Nosso objetivo é promover a adoção responsável, conectando animais resgatados a pessoas que desejam transformar a vida deles — e a sua própria.

          Aqui, acreditamos que cada animal tem uma história única e, com o carinho certo, pode ter um futuro brilhante. Trabalhamos incansavelmente para garantir que nossos animais sejam tratados com respeito, amor e cuidado, oferecendo todo o suporte necessário para garantir uma transição tranquila para o novo lar.

          Nossa missão é mais do que apenas encontrar um lar temporário: queremos que cada um de nossos animais encontre uma família que compreenda a importância da convivência e do compromisso com o bem-estar deles. Junte-se a nós e ajude a transformar vidas — de quatro patas e das pessoas que os acolhem.
        </Intro>
      </Container>
      <Container >
        <Section>
          <Card imagem={kika} nome={'Kiara'} idade={'16'} />
          <Card imagem={kira} nome={'Kiara'} idade={'10'} />
          <Card imagem={kiara} nome={'Kiara'} idade={'5'} />
        </Section>
      </Container>
      <Container >
        <Footer />
      </Container>
    </div>
  );
}

export default App;
