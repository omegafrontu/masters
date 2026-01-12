import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Card, Text, TextInput, Button, SegmentedButtons, HelperText } from 'react-native-paper';
import { useState } from 'react';

export default function Transfer() {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [note, setNote] = useState('');
  const [transferType, setTransferType] = useState('internal');

  const handleTransfer = () => {
    if (!amount || !recipient) {
      // Show error
      return;
    }
    // Simulate transfer
    // Alert might not work on web properly if not handled, but React Native Web handles it with window.alert
    if (typeof window !== 'undefined' && window.alert) {
        window.alert(`Transfer Successful: You sent $${amount} to ${recipient}.`);
    } else {
        Alert.alert('Transfer Successful', `You sent $${amount} to ${recipient}.`);
    }
    setAmount('');
    setRecipient('');
    setNote('');
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <Text variant="headlineSmall" style={styles.title}>Make a Transfer</Text>

      <Card style={styles.card}>
        <Card.Content>
          <SegmentedButtons
            value={transferType}
            onValueChange={setTransferType}
            buttons={[
              { value: 'internal', label: 'Between Accounts' },
              { value: 'external', label: 'To Someone Else' },
            ]}
            style={styles.segment}
          />

          <TextInput
            label={transferType === 'internal' ? "From Account" : "Source Account"}
            value="Checking **** 1234"
            mode="outlined"
            disabled
            style={styles.input}
          />

          <TextInput
            label={transferType === 'internal' ? "To Account" : "Recipient Name/Email"}
            value={recipient}
            onChangeText={setRecipient}
            mode="outlined"
            placeholder={transferType === 'internal' ? "Select Account" : "Enter name or email"}
            style={styles.input}
          />

          <TextInput
            label="Amount"
            value={amount}
            onChangeText={setAmount}
            mode="outlined"
            keyboardType="numeric"
            left={<TextInput.Affix text="$" />}
            style={styles.input}
          />
          <HelperText type="info">
             Available Balance: $4,250.00
          </HelperText>

          <TextInput
            label="Note (Optional)"
            value={note}
            onChangeText={setNote}
            mode="outlined"
            style={styles.input}
          />

          <Button mode="contained" onPress={handleTransfer} style={styles.button}>
            Send Money
          </Button>

        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    marginBottom: 20,
    fontWeight: 'bold',
  },
  card: {
    padding: 8,
  },
  segment: {
    marginBottom: 20,
  },
  input: {
    marginBottom: 10,
    backgroundColor: 'white',
  },
  button: {
    marginTop: 10,
    paddingVertical: 6,
  }
});
