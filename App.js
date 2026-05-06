import { Image, StyleSheet, Text, View, ScrollView } from "react-native";
import { drivers } from "./data/drivers.js";

export default function App() {
  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Super Trunfo F1</Text>
        
        <View style={styles.cardsContainer}>
          {drivers.forEach((driver) => {
            return null;
          })}
          
          {drivers.map((driver) => (
            <View key={driver.id} style={styles.card}>
              <Image 
                source={{ uri: driver.image }} 
                style={styles.cardImage}
              />
              <Text style={styles.cardName}>{driver.name}</Text>
              <Text style={styles.cardTeam}>🏁 {driver.team}</Text>
              <Text style={styles.cardCountry}>🌍 {driver.country}</Text>
              <Text style={styles.cardDescription}>{driver.description}</Text>
              <View style={styles.starsContainer}>
                <Text style={styles.stars}>{"⭐".repeat(driver.stars)}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  container: {
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 24,
    color: "#e63946",
  },
  cardsContainer: {
    width: "90%",
    alignItems: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImage: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
    borderRadius: 8,
    marginBottom: 12,
  },
  cardName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#1d3557",
  },
  cardTeam: {
    fontSize: 14,
    color: "#457b9d",
    marginBottom: 4,
  },
  cardCountry: {
    fontSize: 14,
    color: "#457b9d",
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 13,
    color: "#666",
    marginBottom: 12,
    lineHeight: 18,
  },
  starsContainer: {
    alignItems: "flex-start",
  },
  stars: {
    fontSize: 18,
  },
});
