import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { syncStatus$ } from '../db';

export default function SyncStatusBar() {
  const [status, setStatus] = useState<string>('Idle');

  useEffect(() => {
    const sub = syncStatus$.subscribe((info) => {
      setStatus(`${info.collection}: ${info.status}`);
    });
    return () => sub.unsubscribe();
  }, []);

  return (
    <View style={{ padding: 8, backgroundColor: '#eee' }}>
      <Text>{status}</Text>
    </View>
  );
}
