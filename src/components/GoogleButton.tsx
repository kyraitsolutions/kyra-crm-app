import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import { Button } from "react-native-paper";
import { useEffect } from "react";
import { useAppDispatch } from "../hooks";
import { setCredentials } from "../features/auth/authSlice";
import { useGoogleLoginMutation } from "../api";

WebBrowser.maybeCompleteAuthSession();

export default function GoogleButton() {
  const dispatch = useAppDispatch();
  const [googleLogin, { isLoading }] = useGoogleLoginMutation(); // ✅ mutation hook

  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: "<YOUR_IOS_CLIENT_ID>",
    androidClientId: "<YOUR_ANDROID_CLIENT_ID>",
    webClientId: "<YOUR_WEB_CLIENT_ID>",
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;

      // send the Google token to your backend
      googleLogin({ id_token })
        .unwrap()
        .then((data) => {
          dispatch(setCredentials(data)); // save user + token in store
        })
        .catch((err) => console.error("Google login error:", err));
    }
  }, [response]);

  return (
    <Button
      mode="outlined"
      icon="google"
      loading={isLoading}
      disabled={!request || isLoading}
      onPress={() => promptAsync()}
    >
      Continue with Google
    </Button>
  );
}
