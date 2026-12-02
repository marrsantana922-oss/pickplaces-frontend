import { useRef, useState, useCallback, useEffect } from 'react';

import Places from './components/Places.jsx';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import logoImg from './assets/logo.png';
import AvailablePlaces from './components/AvailablePlaces.jsx';
import Users from './components/Users.jsx';
import { fetchUserPlaces, addUserPlace, removeUserPlace } from './http.js';
import Error from './components/Error.jsx';

function App() {
  const selectedPlace = useRef();

  const [selectedUser, setSelectedUser] = useState(null);
  const [userPlaces, setUserPlaces] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState();
  const [errorUpdatingPlaces, setErrorUpdatingPlaces] = useState();
  const [modalIsOpen, setModalIsOpen] = useState(false);

  // every time the selected user changes, load that user's places
  useEffect(() => {
    if (!selectedUser) {
      setUserPlaces([]);
      setError(undefined);
      return;
    }

    let ignore = false; // avoids showing the places of a previous user

    async function fetchPlaces() {
      setIsFetching(true);
      setError(undefined);

      try {
        const places = await fetchUserPlaces(selectedUser.id);
        if (!ignore) setUserPlaces(places);
      } catch (error) {
        if (!ignore) {
          setError({ message: error.message || 'Failed to fetch user places.' });
        }
      }

      if (!ignore) setIsFetching(false);
    }

    fetchPlaces();

    return () => {
      ignore = true;
    };
  }, [selectedUser]);

  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  async function handleSelectPlace(place) {
    if (!selectedUser) {
      setErrorUpdatingPlaces({ message: 'Select a user first.' });
      return;
    }

    if (userPlaces.some((userPlace) => userPlace.id === place.id)) {
      setErrorUpdatingPlaces({ message: 'The place is already in your list.' });
      return;
    }

    const previousPlaces = userPlaces;
    setUserPlaces([place, ...userPlaces]);

    try {
      await addUserPlace(selectedUser.id, place.id);
    } catch (error) {
      setUserPlaces(previousPlaces);
      setErrorUpdatingPlaces({
        message: error.message || 'Failed to update places.',
      });
    }
  }

  const handleRemovePlace = useCallback(
    async function handleRemovePlace() {
      const previousPlaces = userPlaces;
      const placeId = selectedPlace.current.id;

      setUserPlaces(userPlaces.filter((place) => place.id !== placeId));
      setModalIsOpen(false);

      try {
        await removeUserPlace(selectedUser.id, placeId);
      } catch (error) {
        setUserPlaces(previousPlaces);
        setErrorUpdatingPlaces({
          message: error.message || 'Failed to delete place.',
        });
      }
    },
    [userPlaces, selectedUser]
  );

  function handleError() {
    setErrorUpdatingPlaces(null);
  }

  return (
    <>
      <Modal open={errorUpdatingPlaces} onClose={handleError}>
        {errorUpdatingPlaces && (
          <Error
            title="An error occurred!"
            message={errorUpdatingPlaces.message}
            onConfirm={handleError}
          />
        )}
      </Modal>

      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        <Users selectedUser={selectedUser} onSelectUser={setSelectedUser} />

        {error && <Error title="An error occurred!" message={error.message} />}
        {!error && (
          <Places
            title={
              selectedUser
                ? `${selectedUser.name}'s places`
                : 'Select a user to see their places'
            }
            fallbackText={
              selectedUser
                ? 'Select the places you would like to visit below.'
                : null
            }
            isLoading={isFetching}
            loadingText="Fetching your places..."
            places={userPlaces}
            onSelectPlace={handleStartRemovePlace}
          />
        )}

        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

export default App;
