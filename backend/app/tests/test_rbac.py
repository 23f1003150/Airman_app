from app.core.security import require_roles


def test_rbac_creation():

    checker = require_roles(
        ["ADMIN"]
    )

    assert checker is not None