import { useState } from "react";

import { Button, StyleSheet, Text, TextInput, View } from "react-native";
export default function HomeScreen() {
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState("");
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Lastbench</Text>
      <Text style={styles.subtitle}>
        Your campus your community
        </Text>
      <Text style={styles.subtitle}>
        Built for students by students
      </Text>
      
    <Button 
    title="reset"
    onPress={() => setLikes(0)}
    />

    <View style={styles.card}>
      <Text style={styles.username}>Username</Text>
      <Text style={styles.post}>Anyone going to campus tomorrow?</Text>

      <Text style={styles.likecount}> Likes: {likes} </Text>
      <Button
      title={likes === 0 ? "like" : "unlike"}

      onPress={() => setLikes(likes === 0 ? 1 : 0)}
      />
      <TextInput
      
      placeholder="Write a comment..."
      value={comments}
      onChangeText={setComments}
      />
      <Button
      title="Post comment"
      onPress={() =>{ console.log("Comment posted:", comments);
        setComments("");}
      }
      />
      </View>
      
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#918a8a",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
    color: "black",
    marginTop: 10,
  },
  card:{
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
  },
  username: {
  fontSize: 18,
  fontWeight: "bold",
},

post: {
  fontSize: 16,
  marginTop: 10,
},
likecount: {
  fontSize: 16,
  marginTop: 12,
},
});