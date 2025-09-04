 import {StyleSheet} from 'react-native';
  const mascara = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cavalo: {
    alignItems: 'center',
    color: 'red',
    width: 230,
    height: 200,
    borderWidth: 2,
    borderColor: '#ffcbdb',
    alignSelf:'center',
     marginLeft:20,
    paddingLeft:5,
  },
  caio:{
    color: '#black',
    fontSize:'20',
    margin:'auto',

  },
  meia:{
    alignItems: 'center',
    width:230,
    height:200,
    backgroundColor:'#beedf4',
    marginLeft:20,
    paddingLeft:5,
    alignSelf:'center',
  }
});

export default mascara;