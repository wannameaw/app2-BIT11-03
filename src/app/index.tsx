import { Text, View, StyleSheet, FlatList } from "react-native";

import products from '@/data/products.json'
import ProductCard from "@/component/productCard";

export default function Index() {
  return (
    <View style={styles.container}>

      <Text style={{
        fontSize: 30,
        marginTop: 20,
        fontWeight: 700,
        padding: 20,
        color:"#D9A7C7"
      }}>รายการสินค้า</Text>

      <FlatList
        //ข้อมูลมาจากไหน
        data={products}
        //คีย์หลักคืออะไร
        keyExtractor={(item) => item.id}
        //ใช้ ui หน้าตาแบบไหนแสดงผล
        renderItem={({ item }) => (
          <ProductCard id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
            type={item.type}
            qt={item.qt}
          />
        )}
      />
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //alignItems: "center",
    //justifyContent: "center",
    width: "100%",
    height: "100%",
  },
});
