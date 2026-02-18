import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const filmesEmAlta = [
  {
    id: 1,
    title: "A freira",
    image: "https://br.web.img3.acsta.net/pictures/18/07/18/21/53/1348208.jpg"
  },
  {
    id: 2,
    title: "Annabelle 2",
    image: "https://play-lh.googleusercontent.com/wIVatBnhtoezbttW3Jii-4t4NYDEr2DMGRpVci0PFwK-Q6G1c-zqrjldfI89mTRB9rdVDDTCXdxL1MJWVgg"
  },
  {
    id: 3,
    title: "Imaculada",
    image: "https://upload.wikimedia.org/wikipedia/pt/9/98/Immaculate_2024_poster_br.jpg"
  },
  {
    id: 4,
    title: "Corra",
    image: "https://br.web.img3.acsta.net/pictures/17/04/19/21/08/577190.jpg"
  }
]

const filmes = [
  {
    id: 5,
    title: "Demoniaca",
    image: "https://m.media-amazon.com/images/S/pv-target-images/07d1da52374d383cb97ce7ab2b44efcd599cc67fe3933c12cf7c7c35654e90a1.png"
  },
  {
    id: 6,
    title: "O macaco",
    image: "https://upload.wikimedia.org/wikipedia/pt/1/16/O_Macaco_2025.webp"
  },
  {
    id: 7,
    title: "O exorcista",
    image: "https://br.web.img2.acsta.net/medias/nmedia/18/87/26/84/19873738.jpg"
  },
  {
    id: 8,
    title: "Terrifier",
    image: "https://play-lh.googleusercontent.com/VNS7Lj9vKoKGUBfSwlkOwURZKwZDF4kMux1zDGKPb63qiuVKucLoLOsGw3DB2PMAoDc"
  }
]

const series = [
  {
    id: 9,
    title: "Marianne",
    image: "https://m.media-amazon.com/images/M/MV5BZGZjYmQ4NzItMDA4Mi00ZjRjLWE3Y2ItYmY2ZTJkNmNhYTVmXkEyXkFqcGc@._V1_.jpg"
  },
  {
    id: 10,
    title: "Servant",
    image: "https://resizing.flixster.com/Ob_72PzqrhEKUvwjbFNM3NOGQBY=/ems.cHJkLWVtcy1hc3NldHMvdHZzZXJpZXMvOTk5NjEwNzAtOTJiYy00ZWEwLWI4OWMtMTg1ZmM5YTM0NzhmLnBuZw=="
  },
  {
    id: 11,
    title: "Slasher",
    image: "https://m.media-amazon.com/images/M/MV5BMzgzM2U3YzQtNGQwMi00MmI4LWFhMDEtN2RlMzNkYTBmMGIzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
  },
  {
    id: 12,
    title: "Origem",
    image: "https://upload.wikimedia.org/wikipedia/pt/c/c0/From_%28s%C3%A9rie%29.jpg"
  }
]

export default function Index() {
  return (
    <SafeAreaView style={style.container}>
    <View>
      <Text style={style.mainTitle}>Senaflix</Text>
      <Text style={style.welcomeText}>O melhor app para quem ama filmes e séries</Text>
    </View>
    <View>
      <Text>Filmes em alta</Text>
      <FlatList
        data={filmesEmAlta}
        renderItem={(({item}) => (
          <View>
            <Image style={style.movieImage} source={{uri: item.image}} />
            <Text style={style.mainTitle}>{item.title}</Text>
          </View>
      ))}>

    </FlatList>
    </View>

    <View>
      <Text>Filmes</Text>
      <FlatList
        data={filmes}
        renderItem={(({item}) => (
          <View>
            <Image style={style.movieImage} source={{uri: item.image}} />
            <Text style={style.mainTitle}>{item.title}</Text>
          </View>
      ))}>

    </FlatList>
    </View>

    <View>
      <Text>Séries</Text>
      <FlatList
        data={series}
        renderItem={(({item}) => (
          <View>
            <Image style={style.movieImage} source={{uri: item.image}} />
            <Text style={style.mainTitle}>{item.title}</Text>
          </View>
      ))}>

    </FlatList>
    </View>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    backgroundColor: "#000",
    flex: 1, //Ocupa a tela inteira
    paddingHorizontal: 10
  },
  senaiFlix: {
    flexDirection: "row"
  },
  mainTitle: {
    color: "#720909",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 5
  },
  mainTitle2: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold"
  },
  welcomeText: {
    color: "#fff",
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 20
  },
  movieImage: {
    width: 100,
    height: 160
  },
  movieTitle: {
    color: "#fff",
    marginTop: 5,
    fontSize: 14,
    fontWeight: 400,
    flexWrap: "wrap"
  },
  movieItem: {
    width: 100
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10
  },
  movieList: {
    gap: 15
  },
  section: {
    marginBottom: 30
  }
})
 
