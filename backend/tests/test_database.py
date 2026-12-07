import os
import unittest
from unittest.mock import patch

from database import get_connection


class DatabaseConnectionTestCase(unittest.TestCase):
    @patch("database.psycopg.connect")
    def test_database_url_is_used_when_configured(self, mock_connect):
        with patch.dict(
            os.environ,
            {
                "DATABASE_URL": "postgresql://user:password@host/db?sslmode=require",
                "DB_STATEMENT_TIMEOUT_MS": "3500",
            },
            clear=True,
        ):
            get_connection()

        mock_connect.assert_called_once_with(
            "postgresql://user:password@host/db?sslmode=require",
            options="-c statement_timeout=3500",
        )

    @patch("database.psycopg.connect")
    def test_individual_database_variables_remain_supported(self, mock_connect):
        with patch.dict(
            os.environ,
            {
                "DB_HOST": "db",
                "DB_PORT": "5432",
                "DB_NAME": "servidores",
                "DB_USER": "servidores",
                "DB_PASSWORD": "local-password",
            },
            clear=True,
        ):
            get_connection()

        mock_connect.assert_called_once_with(
            host="db",
            port="5432",
            dbname="servidores",
            user="servidores",
            password="local-password",
            options="-c statement_timeout=2000",
        )


if __name__ == "__main__":
    unittest.main()
