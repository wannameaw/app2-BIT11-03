import { Image, StyleSheet, Text, View } from 'react-native'

type ProductCardProps ={
    id:string,
    name:string,
    price:number,
    image:string,
    type:string,
    qt:string,
}

export default function ProductCard({id ,name ,price ,image,type,qt}:ProductCardProps){
    return(
        <View style={cardStyle.box}>

            <Image source={{uri :image}} width={100} height={100}/>
           <View style={{flexDirection:"column"}}>
             <Text 
            style={{fontWeight:200,
                marginLeft:20
            }}>{name}
            </Text>
            <Text style={{fontWeight:200,
                marginLeft:20
            }}>{type}</Text>
            <Text style={{fontWeight:200,
                marginLeft:20
            }}>{qt}</Text>

           </View>
            <View style={{alignItems:"flex-end",
                flex:1
            }} >
                <Text>{price}</Text>
            </View>

        </View>
    )
}

const cardStyle = StyleSheet.create({
    box:{
        width:350,
        backgroundColor:"#e187c0",
        flexDirection:"row",
        margin:10,
        padding:10,
        borderRadius:20,
       marginLeft:30,
        alignItems:"center",
    }
})