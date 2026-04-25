
    let products = [
    product.name, product.deliveryMode, product.PaymentMode, product.price, product.negotiatable, product.img, produt.timeUploaded, product.Location, product.vendorId, product.vendorName, product.available
    ];

    let vendors = [
    vendor.firstName, Vendor.lastName, vendor.VendorAlias, vendor.locaton, vendor.status, vendor.shopImg, vendor.email, vendor.whatsappNumber
    ]

import {initialiseApp} from "firebase/app"
import {getFireStore} from "firebase/firestore"
import {getAuth} from "firebase/auth"
import {getStorage} from "firebase/storage"


const app = initialiseApp(firebaseConfig)
const db = getFireStore(app)
const auth = getAuth(app)
const storage = getStorage(app)
export {db, auth, storage}

