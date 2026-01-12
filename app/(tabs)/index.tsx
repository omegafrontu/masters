import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button, Avatar, useTheme } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function Dashboard() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.greeting}>Welcome back, User!</Text>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">Total Balance</Text>
          <Text variant="displayMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>$12,450.00</Text>
        </Card.Content>
        <Card.Actions>
           <Button onPress={() => router.push('/(tabs)/accounts')}>View All Accounts</Button>
        </Card.Actions>
      </Card>

      <View style={styles.quickActions}>
        <Button mode="contained" icon="send" onPress={() => router.push('/(tabs)/transfer')} style={styles.actionButton}>
          Transfer
        </Button>
        <Button mode="contained-tonal" icon="cash" onPress={() => {}} style={styles.actionButton}>
          Pay Bills
        </Button>
        <Button mode="contained-tonal" icon="dots-horizontal" onPress={() => {}} style={styles.actionButton}>
          More
        </Button>
      </View>

      <Text variant="titleLarge" style={styles.sectionTitle}>Recent Transactions</Text>
      
      <Card style={styles.transactionCard}>
        <Card.Title
          title="Grocery Store"
          subtitle="Today, 12:30 PM"
          left={(props) => <Avatar.Icon {...props} icon="cart" style={{backgroundColor: theme.colors.secondary}} />}
          right={(props) => <Text {...props} style={styles.amount}>-$45.00</Text>}
        />
      </Card>
      
      <Card style={styles.transactionCard}>
        <Card.Title
          title="Salary Deposit"
          subtitle="Yesterday, 9:00 AM"
          left={(props) => <Avatar.Icon {...props} icon="cash-multiple" style={{backgroundColor: 'green'}} />}
          right={(props) => <Text {...props} style={[styles.amount, {color: 'green'}]}>+$3,200.00</Text>}
        />
      </Card>

      <Card style={styles.transactionCard}>
        <Card.Title
          title="Netflix Subscription"
          subtitle="Jan 10, 2026"
          left={(props) => <Avatar.Icon {...props} icon="movie" style={{backgroundColor: 'red'}} />}
          right={(props) => <Text {...props} style={styles.amount}>-$15.00</Text>}
        />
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
  header: {
    marginBottom: 20,
  },
  greeting: {
    fontWeight: 'bold',
  },
  card: {
    marginBottom: 20,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  sectionTitle: {
    marginBottom: 10,
    fontWeight: 'bold',
  },
  transactionCard: {
    marginBottom: 10,
  },
  amount: {
    marginRight: 16,
    fontWeight: 'bold',
    fontSize: 16,
  }
});
