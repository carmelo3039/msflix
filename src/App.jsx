
import Header from './Components/Header/Header'
import Footer from './Components/Footer/Footer'
import Banner from './Components/Banner/Banner'
import Container from './Components/Container/Container'
import Card from './Components/Card/Card'
import Category from './Components/Category/Category'
import videos from "./JSON/videos.json";

const categories =[
  "Geografia",
  "Como fazer e usar",
  "Astronomia e Geografia",
  "Climatologia, Meteorologia, Vegetação",
  "Geologia e Hidrografia"
]
const filterCategory=(id)=>{
  return videos.filter(video=>video.category=== categories[id])
}

const App = () => {
  return (
    <>
      <Header/>
      <Banner image="banner-home"/>
      <Container>
        
      <Category Category={categories[0]}>
        {filterCategory(0).map((video)=><Card id={video.id} key={video.id}/>)}
      </Category>
       <Category Category={categories[1]}>
        {filterCategory(1).map((video)=><Card id={video.id} key={video.id}/>)}
      </Category>
       <Category Category={categories[2]}>
        {filterCategory(2).map((video)=><Card id={video.id} key={video.id}/>)}
      </Category>
       <Category Category={categories[3]}>
        {filterCategory(3).map((video)=><Card id={video.id} key={video.id}/>)}
      </Category>
       <Category Category={categories[4]}>
        {filterCategory(4).map((video)=><Card id={video.id} key={video.id}/>)}
      </Category>
      </Container>
      <Footer/>
    </>
  )
}

export default App;