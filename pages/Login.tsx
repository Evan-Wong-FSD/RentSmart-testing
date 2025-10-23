import { StyleSheet, View, TextInput, ViewProps, TouchableWithoutFeedback } from 'react-native';
import { Button, Card, Text, Input, Modal } from '@ui-kitten/components';
import { useState } from 'react';
import { Eye, EyeOff } from 'react-native-feather';
import { Dimensions } from 'react-native';

const LoginInput = (props): React.ReactElement => {
  return (
    <Input
      status={props.status}
      placeholder={props.placeholder}
      {...props.input}
    />
  )
}

const Body = (props): React.ReactElement => {
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  const toggleSecureEntry = (): void => {
    setSecureTextEntry(!secureTextEntry);
  };

  const renderIcon = (props): React.ReactElement => (
    <TouchableWithoutFeedback onPress={toggleSecureEntry}>
      {
        secureTextEntry
          ? <EyeOff stroke="black" />
          : <Eye stroke="black" />
      }
    </TouchableWithoutFeedback>
  );

  const renderCaption = (): React.ReactElement => {
    return (
      <View style={styles.captionContainer}>
        {/* <Text>Password is wrong.</Text> */}
        <Text style={styles.captionText}>
          {/* Password is wrong. */}
          {
            props.loginSuccess === undefined || props.loginSuccess ? '' : 'Username or Password are wrong.'
          }
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.bodyContainer}>
      <Text category='h1'>Login</Text>

      <View style={styles.bodySubContainer}>
        <LoginInput
          status='basic'
          placeholder='Username'
          input={{ value: props.username, onChangeText: props.setUsername, label: 'Username', caption: renderCaption }}
        />

        <LoginInput
          status='basic'
          placeholder='Password'
          input={{ value: props.password, onChangeText: props.setPassword, label: 'Password', secureTextEntry, accessoryRight: renderIcon, caption: renderCaption }}
        />
      </View>

    </View>
  )
}


const LoginPage = (props): React.ReactElement => (
  <View
    style={styles.card}
  >
    <Body {...props} />

    <View
      {...props}
      style={[props.style, styles.footerContainer]}
    >
      <Button
        style={styles.footerControl}
        size='small'
        onPress={props.onclickSubmit}
      >
        Login
      </Button>
    </View>
  </View>
);

const LoginAlert = (props) => {
  const { showLoginAlert, setShowLoginAlert, loginSuccess, setShowUpdateAlert } = props
  return (
    <Modal
      visible={showLoginAlert}
      backdropStyle={styles.backdrop}
    // onBackdropPress={() => setShowLoginAlert(false)}
    >
      <Card disabled={true}>
        <Text category='h1'>
          {loginSuccess ? 'Login succeeded' : 'Login Failed'}
        </Text>
        <Button onPress={() => {
          setShowLoginAlert(false)
          if (loginSuccess) setShowUpdateAlert(true)
        }}>
          Ok
        </Button>
      </Card>
    </Modal>
  )
}

const UpdateAlert = (props): React.ReactElement => {
  // const navigation = useNavigation();
  const { showUpdateAlert, setShowUpdateAlert } = props
  return (
    <Modal
      visible={showUpdateAlert}
      backdropStyle={styles.backdrop}
    // onBackdropPress={() => setShowUpdateAlert(false)}
    >
      <Card disabled={true}>
        <Text category='h1'>
          Current version is too old
        </Text>
        <View style={styles.updateAlertContainer}>
          <View style={styles.updateAlertSubContainer}>
            <Button onPress={() => setShowUpdateAlert(false)}>
              Cancel
            </Button>

            <Button onPress={() => {
              setShowUpdateAlert(false)
              props.navigation.navigate('webpage')
            }}>
              Update
            </Button>
          </View>
        </View>
      </Card>
    </Modal>
  )
}

export default function Login(props) {
  const loginInfo = [
    { username: 'peter', password: '123456' },
    { username: 'alice', password: '23456' },
    { username: 'evan', password: '56789' },
  ]
  const [username, setUsername] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [loginSuccess, setLoginSuccess] = useState<boolean>(undefined)
  const [showLoginAlert, setShowLoginAlert] = useState<boolean>(false)
  const [showUpdateAlert, setShowUpdateAlert] = useState<boolean>(false)

  const onclickSubmit = () => {
    const usernames = loginInfo.map(elem => elem.username)
    const passwords = loginInfo.map(elem => elem.password)
    const result = usernames.includes(username) && passwords.includes(password)
    setLoginSuccess(result)
    if (username && password) setShowLoginAlert(true)
  }

  return (
    <View style={styles.container}>
      <LoginPage
        {...{ onclickSubmit, loginSuccess, username, password, setUsername, setPassword }}
      />
      <LoginAlert {...{ showLoginAlert, setShowLoginAlert, loginSuccess, setShowUpdateAlert }} />
      <UpdateAlert {...{ showUpdateAlert, setShowUpdateAlert, navigation: props.navigation }} />
    </View>
  )

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    flex: 0.35,
    width: Dimensions.get('window').width * 0.8
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingVertical: 10
  },
  footerControl: {
    marginHorizontal: 2,
  },
  captionContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  captionText: {
    color: 'red'
  },
  backdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bodyContainer: {
    flex: 1
  },
  bodySubContainer: {
    justifyContent: 'space-around',
    flex: 1,
  },
  updateAlertContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  },
  updateAlertSubContainer: {
    flexDirection: 'row',
    columnGap: 10
  }
});