import React, { useState } from 'react';
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props';
import { Button, Card, Container, Form } from 'react-bootstrap';

const appId = import.meta.env.VITE_FACEBOOK_APP_ID;
const apiVersion = import.meta.env.VITE_FACEBOOK_API_VERSION || 'v24.0';

function LoginForm() {
  return (
    <Form className="border rounded p-3 mb-4">
      <fieldset disabled>
        <legend className="h6">Standard site login</legend>
        <Form.Group controlId="site-name" className="mb-2">
          <Form.Label>Name</Form.Label>
          <Form.Control name="name" autoComplete="name" />
        </Form.Group>
        <Form.Group controlId="site-email" className="mb-2">
          <Form.Label>Email</Form.Label>
          <Form.Control name="email" type="email" autoComplete="email" />
        </Form.Group>
        <Button type="button" variant="secondary">Login</Button>
      </fieldset>
    </Form>
  );
}

function Home({ profile, onSignOut }) {
  return (
    <>
      {profile.picture && <img className="rounded-circle mb-3" src={profile.picture} alt="" width="64" height="64" referrerPolicy="no-referrer" />}
      <h2>Welcome back, {profile.name}!</h2>
      <p>This is the home page of the app.</p>
      <Button variant="outline-primary" onClick={onSignOut}>Back to login</Button>
    </>
  );
}

export default function App() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  function handleResponse(response) {
    if (!response?.accessToken || !response.name) {
      setError('Facebook sign-in did not complete. You can try again.');
      return;
    }
    setError('');
    setProfile({ name: response.name, picture: response.picture?.data?.url });
  }

  return (
    <Container as="main" className="my-5" style={{ maxWidth: '38rem' }}>
      <Card>
        <Card.Header><h1 className="h3 mb-0">My React App</h1></Card.Header>
        <Card.Body>
          {profile ? <Home profile={profile} onSignOut={() => setProfile(null)} /> : (
            <>
              <h2 className="h5 mb-3">Sign in</h2>
              <LoginForm />
              {appId ? (
                <FacebookLogin appId={appId} version={apiVersion.replace(/^v/, '')}
                  fields="name,picture" scope="public_profile" autoLoad={false}
                  disableMobileRedirect
                  callback={handleResponse}
                  onFailure={() => setError('Facebook sign-in did not complete. You can try again.')}
                  render={({ onClick, isDisabled, isProcessing }) => (
                    <Button onClick={onClick} disabled={isDisabled || isProcessing}>
                      Continue with Facebook
                    </Button>
                  )} />
              ) : (
                <>
                  <Button disabled>Continue with Facebook</Button>
                  <p className="mt-2 mb-0" role="status">Add a Facebook App ID to .env to enable sign-in.</p>
                </>
              )}
              {error && <p className="mt-2 text-danger" role="alert">{error}</p>}
            </>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}
