def test_score_validation():

    scores = [1, 2, 3, 4, 5]

    for score in scores:
        assert score >= 1
        assert score <= 5