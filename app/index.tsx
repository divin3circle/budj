import placeholder from "@/assets/images/placeholder.png";
import { Offer, useNavigationData } from "@/hooks/use-navigation-data";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { AppleMaps, GoogleMaps } from "expo-maps";
import { useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function Maps() {
  const { allMerchants } = useNavigationData();
  const [locationIndex, setLocationIndex] = useState(0);

  const cameraPosition = {
    coordinates: {
      latitude: allMerchants[locationIndex].latitude,
      longitude: allMerchants[locationIndex].longitude,
    },
    zoom: 15,
  };

  const calculateTimeRemaining = (endDate: string | undefined) => {
    if (!endDate) return "Ending soon";
    const now = new Date();
    const end = new Date(endDate);
    // reversed this computation to avoid negative values
    const timeRemaining = now.getTime() - end.getTime();
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    return `${days} days remaining`;
  };

  const renderOffer = ({ item }: { item: Offer }) => {
    return (
      <View style={styles.offerContainer}>
        <Ionicons
          name={item.type === "cashback" ? "cash-outline" : "medal-outline"}
          size={24}
          color={item.type === "cashback" ? "#183BEAFF" : "#585853FF"}
        />
        <Text style={styles.offerUpto}>{item.upto.toLocaleString()}</Text>
        <Text style={styles.offerType}>
          {item.type === "cashback" ? `${item.value}%` : "Earn Royalty"}{" "}
          {item.type}
        </Text>
      </View>
    );
  };

  const renderMerchantAndControls = () => {
    return (
      <View style={styles.controlContainer}>
        <View style={styles.merchantContainer}>
          <View style={styles.merchantInfoContainer}>
            <Image
              source={
                allMerchants[locationIndex].logo
                  ? { uri: allMerchants[locationIndex].logo }
                  : placeholder
              }
              style={styles.merchantLogo}
            />
            <View style={styles.merchantInfo}>
              <Text style={styles.merchantName}>
                {allMerchants[locationIndex].name}
              </Text>
              <Text style={styles.merchantCategory}>
                {allMerchants[locationIndex].street}
              </Text>
            </View>
          </View>
          <View style={styles.merchantDetailsContainer}>
            <View style={styles.merchantDetailsItem}>
              <Ionicons name="star-outline" size={14} color="#183BEAFF" />
              <Text style={styles.merchantCategory}>
                {allMerchants[locationIndex].rating.toFixed(1)}
              </Text>
            </View>
            <Text style={styles.merchantCategory}>
              <Ionicons name="storefront-outline" size={14} color="#000" />{" "}
              {allMerchants[locationIndex].category}
            </Text>
          </View>
        </View>
        <FlatList
          data={allMerchants[locationIndex].offers}
          renderItem={renderOffer}
          horizontal
          style={styles.offersContainer}
          showsHorizontalScrollIndicator={false}
        />
        <View style={styles.offerExpiryDetails}>
          <Text style={styles.offerExpiryDetailsText}>
            {allMerchants[locationIndex].offersLeft || "A few"} offers remaining
          </Text>
          <Text style={styles.offerExpiryDetailsText}>
            {calculateTimeRemaining(allMerchants[locationIndex].offerEnd)}{" "}
          </Text>
        </View>
        <View style={styles.buttonsContainer}>
          <Pressable
            style={styles.previousButton}
            onPress={handlePreviousLocation}
          >
            <Ionicons name="arrow-back-outline" size={24} color="#fff" />
          </Pressable>
          <Pressable style={styles.nextButton} onPress={handleNextLocation}>
            <Text style={styles.buttonText}>Next</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  const handleNextLocation = () => {
    if (locationIndex === allMerchants.length - 1) {
      setLocationIndex(0);
    } else {
      setLocationIndex(locationIndex + 1);
    }
  };

  const handlePreviousLocation = () => {
    if (locationIndex === 0) {
      setLocationIndex(allMerchants.length - 1);
    } else {
      setLocationIndex(locationIndex - 1);
    }
  };

  if (Platform.OS === "ios") {
    return (
      <>
        <AppleMaps.View style={{ flex: 1 }} cameraPosition={cameraPosition} />
        {renderMerchantAndControls()}
      </>
    );
  } else if (Platform.OS === "android") {
    return (
      <>
        <GoogleMaps.View style={{ flex: 1 }} cameraPosition={cameraPosition} />
        {renderMerchantAndControls()}
      </>
    );
  } else {
    return <Text>Maps are only available on Android and iOS</Text>;
  }
}

const styles = StyleSheet.create({
  controlContainer: {
    backgroundColor: "#f9f9f9",
    padding: 14,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    width: width,
    height: width * 0.7,
    borderWidth: 1,
    borderColor: "#CECCCCFF",
  },
  merchantContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 14,
  },
  merchantInfoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  merchantLogo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#CECCCCFF",
  },
  merchantInfo: {
    gap: 4,
  },
  merchantName: {
    fontSize: 16,
    fontWeight: "semibold",
  },
  merchantCategory: {
    fontSize: 14,
    color: "#666",
    textTransform: "capitalize",
  },
  merchantDetailsContainer: {
    gap: 4,
  },
  merchantDetailsItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  offerContainer: {
    padding: 14,
    borderRadius: 20,
    backgroundColor: "#transparent",
    borderWidth: 1,
    borderColor: "#CECCCCFF",
    height: 100,
    marginRight: 14,
    width: 200,
    alignItems: "center",
    justifyContent: "center",
  },
  offersContainer: {
    maxHeight: 120,
    marginTop: 14,
    marginHorizontal: 14,
  },
  offerType: {
    fontSize: 14,
    textAlign: "center",
    color: "#666",
  },
  offerValue: {
    fontSize: 14,
    fontWeight: "semibold",
  },
  offerUpto: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  offerExpiryDetails: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 14,
  },
  offerExpiryDetailsText: {
    fontSize: 14,
    color: "#666",
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 14,
    marginTop: 14,
    gap: 14,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  previousButton: {
    backgroundColor: "#183BEAFF",
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: "#CECCCCFF",
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  nextButton: {
    backgroundColor: "#EBEBEBFF",
    padding: 14,
    borderRadius: 20,
    width: width - 105,
    borderWidth: 1,
    borderColor: "#CECCCCFF",
    alignItems: "center",
    justifyContent: "center",
  },
});
