// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
	apiKey: 'AIzaSyCnjM7ik1ttz8ohy92m6gcrXCm7-Qij_t4',
	authDomain: 'cash-vision-dd756.firebaseapp.com',
	projectId: 'cash-vision-dd756',
	storageBucket: 'cash-vision-dd756.appspot.com',
	messagingSenderId: '502950109392',
	appId: '1:502950109392:web:4ed2798cb470e754aefed5',
	measurementId: 'G-9FP5EVMTTH',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null
const auth = getAuth(app)
const firestore = getFirestore(app)

export { app, analytics, auth, firestore }
