// src/App.tsx
import React, { useEffect, useState } from 'react';
import { SafeAreaView, FlatList, Text, Image, ActivityIndicator, Button } from 'react-native';
import { fetchCharacters } from './services/api';
import { Character, CharacterResponse } from './types';

const App = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  useEffect(() => {
    const loadCharacters = async () => {
      setLoading(true);
      try {
        const data: CharacterResponse = await fetchCharacters(page);
        setCharacters(data.results);
        setTotalPages(data.info.pages);
      } catch (error) {
        console.error('Error al cargar personajes:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCharacters();
  }, [page]);

  const renderItem = ({ item }: { item: Character }) => (
    <SafeAreaView style={{ flexDirection: 'row', marginBottom: 10 }}>
      <Image source={{ uri: item.image }} style={{ width: 50, height: 50, borderRadius: 25 }} />
      <Text style={{ marginLeft: 10, alignSelf: 'center' }}>{item.name}</Text>
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={{ flex: 1, padding: 10 }}>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <>
          <FlatList
            data={characters}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            ListFooterComponent={
              <Button
                title="Cargar más"
                onPress={() => setPage((prevPage) => Math.min(prevPage + 1, totalPages))}
                disabled={page >= totalPages}
              />
            }
          />
          <Button
            title="Página Anterior"
            onPress={() => setPage((prevPage) => Math.max(prevPage - 1, 1))}
            disabled={page <= 1}
          />
        </>
      )}
    </SafeAreaView>
  );
};

export default App;
