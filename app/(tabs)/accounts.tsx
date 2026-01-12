import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Divider, useTheme } from 'react-native-paper';

export default function Accounts() {
  const theme = useTheme();

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>Your Accounts</Text>
      
      <Card style={styles.card}>
        <Card.Title title="Checking Account" subtitle="**** 1234" />
        <Card.Content>
          <Text variant="displaySmall">$4,250.00</Text>
          <Text variant="bodyMedium">Available Balance</Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Savings Account" subtitle="**** 5678" />
        <Card.Content>
          <Text variant="displaySmall">$8,200.00</Text>
          <Text variant="bodyMedium">Available Balance</Text>
        </Card.Content>
      </Card>

      <Text variant="headlineSmall" style={styles.title}>Credit Cards</Text>

      <Card style={styles.card}>
        <Card.Title title="Platinum Rewards" subtitle="**** 9012" />
        <Card.Content>
          <Text variant="displaySmall" style={{color: theme.colors.error}}>$1,240.50</Text>
          <Text variant="bodyMedium">Current Balance</Text>
          <Divider style={{marginVertical: 10}} />
           <Text variant="bodySmall">Available Credit: $8,759.50</Text>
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
    marginBottom: 10,
    marginTop: 10,
    fontWeight: 'bold',
  },
  card: {
    marginBottom: 15,
  }
});
